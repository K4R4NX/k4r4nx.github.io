// Makes <Badge>, <Badges> and <Step> usable in every .md/.mdx file without importing them.
import MDXComponents from '@theme-original/MDXComponents';
import {Badge, Badges, Step} from '@site/src/components/Neon';

export default {
  ...MDXComponents,
  Badge,
  Badges,
  Step,
};
