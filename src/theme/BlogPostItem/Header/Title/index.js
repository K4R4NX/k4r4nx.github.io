// Wraps the default blog post title to also show `subtitle:` from the front matter.
import React from 'react';
import Title from '@theme-original/BlogPostItem/Header/Title';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';

export default function TitleWithSubtitle(props) {
  const {frontMatter, isBlogPostPage} = useBlogPost();
  const subtitle = frontMatter.subtitle;
  return (
    <>
      <Title {...props} />
      {subtitle && isBlogPostPage && <p className="post-subtitle">{subtitle}</p>}
    </>
  );
}
