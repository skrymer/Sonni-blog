# Sonni's blog

Random personal posts. Live at https://skrymer.github.io/Sonni-blog/

Built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Adding a post

1. Copy `templates/post.md` to `src/content/posts/<slug>/index.md` and add any photos to the same folder.
2. Fill in the frontmatter. `tags`, `emoji` and `cover` are optional.
3. Set `draft: false` (or remove it) to publish.
4. Strip location metadata from photos before committing. The repo is public.

## Feed

`src/pages/rss.xml.ts` builds the feed at `rss.xml`. New posts are added when they're published, and drafts stay out.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321/Sonni-blog/
npm run build
```
