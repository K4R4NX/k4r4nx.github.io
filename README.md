# k4r4nx.github.io

Source of https://k4r4nx.github.io (Docusaurus). Every push to `main` builds and publishes the site
through GitHub Actions (`.github/workflows/deploy.yml`).

## Publishing a post

1. Add the post to `blog/` as `<date>-<slug>/index.md` (or `.mdx`), with its images in the same folder.
2. Front matter needs `title`, `date` and `tags`, and `draft: false` (`draft: true` keeps it off the site).
3. Commit and push. The workflow builds and deploys the site.

## Local preview

```bash
npm install
npm run start
```
