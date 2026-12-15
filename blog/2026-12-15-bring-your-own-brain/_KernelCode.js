import './_KernelCode.css';
import React from 'react';
import {Highlight} from 'prism-react-renderer';
import {usePrismTheme} from '@docusaurus/theme-common';

/*
 * "Kernel code N." card for the BYOB post: verbatim Ghidra / capstone output from wesp.sys.
 * The `card` prop is built by scripts/kernel-cards.mjs from the post's markdown.
 *
 * VERBATIM RULE: the code text is rendered exactly as given. Highlighting only wraps it in
 * spans; markers, line numbers and bands live outside the text (gutter, background), are not
 * selectable, and nothing is inserted into or removed from the code. Lines never wrap.
 */

// "wesp.sys · RuleEngine::process_event_internal<FileCreate> · build 29712 · capstone"
function parseHeader(h) {
  const parts = h.split(' · ');
  return {
    file: parts[0],
    fn: parts[1],
    build: (parts.find((p) => p.startsWith('build ')) || '').replace('build ', ''),
    tool: parts[parts.length - 1],
    full: h,
  };
}

// Inline markdown for labels: `code` and **bold** only.
function Inline({text}) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((t, i) =>
    t.startsWith('`') ? (
      <code key={i}>{t.slice(1, -1)}</code>
    ) : t.startsWith('**') ? (
      <strong key={i}>{t.slice(2, -2)}</strong>
    ) : (
      t
    ),
  );
}

// Disassembly: colour the address column, mnemonic, size keywords, registers and numbers.
const ASM_LINE = /^(wesp\+0x[0-9a-f]+)(\s+)(\S+)(.*)$/;
const ASM_TOKENS =
  /(\b(?:byte|word|dword|qword|xmmword|ptr)\b|\b(?:r(?:[0-9]{1,2}[bwd]?|[a-ds][xpi]|[sb]p|ip)|e(?:[a-d]x|[sd]i|[sb]p)|[a-d][lhx]|[sd]il?|[sb]pl?)\b|\b0x[0-9a-f]+\b|\b\d+\b)/;
// R5 annotated asm: "mnemonic operands   // wesp+0x…  note" (comment dimmed).
const ASM_R5 = /^(\S+)(.*?)(\s*\/\/.*)?$/;
function asmTokens(line) {
  if (!/^wesp\+0x/.test(line)) {
    const r = line.match(ASM_R5);
    if (!r) return [{c: '', t: line}];
    const ops = (r[2] || '').split(ASM_TOKENS).map((t) => ({
      t,
      c: !t
        ? ''
        : /^(byte|word|dword|qword|xmmword|ptr)$/.test(t)
          ? 'kw'
          : /^(0x[0-9a-f]+|\d+)$/.test(t)
            ? 'num'
            : ASM_TOKENS.test(t) && !/\s/.test(t)
              ? 'reg'
              : '',
    }));
    return [{c: 'op', t: r[1]}, ...ops, {c: 'cmt', t: r[3] || ''}].filter((x) => x.t);
  }
  const m = line.match(ASM_LINE);
  if (!m) return [{c: '', t: line}];
  const rest = m[4].split(ASM_TOKENS).map((t) => ({
    t,
    c: !t
      ? ''
      : /^(byte|word|dword|qword|xmmword|ptr)$/.test(t)
        ? 'kw'
        : /^(0x[0-9a-f]+|\d+)$/.test(t)
          ? 'num'
          : ASM_TOKENS.test(t) && !/\s/.test(t)
            ? 'reg'
            : '',
  }));
  return [{c: 'addr', t: m[1]}, {c: '', t: m[2]}, {c: 'op', t: m[3]}, ...rest].filter((x) => x.t);
}

function Rows({lines, marks, numbered, render}) {
  return lines.map((line, i) => {
    const mk = marks[i];
    return (
      <span key={i} className={`kcode__row${mk?.band ? ' is-band' : ''}`}>
        <span className="kcode__gutter" aria-hidden="true">
          <span className="kcode__mk">{mk?.glyphs.join('') || ''}</span>
          {numbered && <span className="kcode__ln">{i + 1}</span>}
        </span>
        <span className="kcode__txt">{render(line, i)}</span>
        {'\n'}
      </span>
    );
  });
}

function CodeBlock({seg}) {
  const prism = usePrismTheme();
  const lines = seg.code.split('\n');
  if (seg.lang === 'text') {
    // Plain dump (e.g. a pefile table): only the address column is coloured.
    return (
      <pre className="kcode__pre kcode__pre--text">
        <code>
          <Rows
            lines={lines}
            marks={seg.marks}
            numbered={false}
            render={(line) => {
              const m = line.match(/^(wesp\+0x[0-9a-f]+)(.*)$/);
              return m ? [<span key="a" className="kc-addr">{m[1]}</span>, m[2]] : line;
            }}
          />
        </code>
      </pre>
    );
  }
  if (seg.lang === 'asm') {
    return (
      <pre className="kcode__pre kcode__pre--asm">
        <code>
          <Rows
            lines={lines}
            marks={seg.marks}
            numbered={!/^wesp\+0x/.test(lines[0])}
            render={(line) => asmTokens(line).map((t, k) => (t.c ? <span key={k} className={`kc-${t.c}`}>{t.t}</span> : t.t))}
          />
        </code>
      </pre>
    );
  }
  return (
    <Highlight code={seg.code} language={seg.lang === 'c' ? 'c' : seg.lang} theme={prism}>
      {({tokens, getTokenProps}) => (
        <pre className="kcode__pre kcode__pre--c">
          <code>
            <Rows
              lines={lines}
              marks={seg.marks}
              numbered
              render={(_, i) =>
                (tokens[i] || []).map((token, k) => {
                  const {style, children} = getTokenProps({token});
                  return <span key={k} style={style}>{children}</span>;
                })
              }
            />
          </code>
        </pre>
      )}
    </Highlight>
  );
}

export default function KernelCode({n, card, children}) {
  const letters = Object.keys(card.headers).filter(Boolean);
  const main = card.headers[''] ? parseHeader(card.headers['']) : null;
  const parts = letters.map((l) => parseHeader(card.headers[l]));
  const tools = main ? [main.tool] : [...new Set(parts.map((p) => p.tool))];
  const build = main?.build || parts[0]?.build;
  const fnText = main ? main.fn : `${parts.length} functions`;

  return (
    <figure className="kcode" id={`kernel-code-${n}`}>
      <figcaption className="kcode__bar">
        <span className="kcode__title" title={main ? main.full : letters.map((l) => `${l}: ${card.headers[l]}`).join('\n')}>
          <span className="kcode__n">Kernel code {n}</span>
          <span className="kcode__path">
            {(main || parts[0]).file} · <span className="kcode__fn">{fnText}</span> · build {build}
          </span>
        </span>
        <span className="kcode__badges">
          {tools.map((t) => (
            <span key={t} className="kcode__tool">{t}</span>
          ))}
          <span className="kcode__pill">{build}</span>
        </span>
      </figcaption>
      {card.note && (
        <div className="kcode__note">
          <Inline text={card.note} />
        </div>
      )}

      <div className="kcode__body">
        {card.segments.map((seg, k) => {
          if (seg.type === 'code') return <CodeBlock key={k} seg={seg} />;
          if (seg.type === 'gap')
            return (
              <div key={k} className="kcode__gap">
                <span><Inline text={seg.text} /></span>
              </div>
            );
          const h = seg.letter && card.headers[seg.letter] ? parseHeader(card.headers[seg.letter]) : null;
          return (
            <div key={k} className="kcode__label">
              {seg.letter && <span className="kcode__letter">{seg.letter}</span>}
              {h && (
                <span className="kcode__sub" title={h.full}>
                  {h.fn} · {h.tool}
                </span>
              )}
              <span className="kcode__desc"><Inline text={seg.text} /></span>
            </div>
          );
        })}
      </div>

      <div className="kcode__callouts">{children}</div>

      {card.after?.length > 0 && (
        <div className="kcode__after">
          {card.after.map((seg, k) =>
            seg.type === 'code' ? (
              <CodeBlock key={k} seg={seg} />
            ) : (
              <div key={k} className="kcode__label">
                <span className="kcode__desc"><Inline text={seg.text} /></span>
              </div>
            ),
          )}
        </div>
      )}
    </figure>
  );
}
