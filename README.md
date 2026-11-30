# shamendra.xyz

Personal site of Siri Shamendra. A single-page Next.js app exported as static HTML and hosted on GitHub Pages.

```sh
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # static site in ./out
```

Every push to `main` builds and deploys through `.github/workflows/pages.yml`.
The custom domain is set in `public/CNAME`.
