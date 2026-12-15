import React from 'react';

/** <Badge type="ok|warn|fail|info">Real-time protection</Badge> */
export function Badge({type = 'info', children}) {
  const icon = {ok: '✓', warn: '!', fail: '✗', info: 'i'}[type] ?? 'i';
  return (
    <span className={`badge-neon badge-neon--${type}`}>
      {icon} {children}
    </span>
  );
}

/** <Badges> ...several <Badge>... </Badges>  (one wrapping row) */
export function Badges({children}) {
  return <div className="badges">{children}</div>;
}

/**
 * Numbered step card. Color cycles with the number.
 * <Step n={2} title="The Primary Session Check"> markdown here </Step>
 */
export function Step({n = 1, title, children}) {
  const color = ((Number(n) - 1) % 6) + 1;
  return (
    <div className={`step step--c${color}`}>
      <div className="step-head">
        <span className="step-num">{String(n).padStart(2, '0')}</span>
        <span>{title}</span>
      </div>
      <div className="step-body">{children}</div>
    </div>
  );
}
