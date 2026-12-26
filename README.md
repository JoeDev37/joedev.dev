# joedev.dev

A Quartz 4 portfolio for programming projects, Phaser projects, and the Vault.

## Preview and build

Use Node.js 22+ and npm 10.9.2+.

```bash
npm ci
npm run quartz -- build --serve
npm run quartz -- build
npm test
```

## Content and styling

- Edit Markdown under `content/projects`, `content/phaser`, and `content/vault`. Set `publish: true` to publish an approved entry. Drafts remain excluded.
- Phaser entries support `description`, `technologies`, `repository`, `demo`, `order`, and an optional `art` list of paths relative to `content/`.
- Skills are listed in `quartz/components/Portfolio.tsx`. Update only with confirmed technologies.
- The Catppuccin Mocha variables and responsive styles live in `quartz/styles/custom.scss`.
- Font Awesome 6.7.2 and Inter are served locally from `quartz/static/vendor/`. Upstream licenses are included alongside the assets.

## GitHub contributions

`scripts/update-github.mjs` fetches the publicly visible calendar from GitHub's
`https://github.com/users/JoeDev37/contributions` page and saves a snapshot in
`data/github-activity.ts`. No token or third-party graph service is required.
The daily Actions workflow refreshes the snapshot and uploads a built artifact.
Run `node scripts/update-github.mjs` before a local build to refresh it manually.

The endpoint serves GitHub's public HTML and its markup is not a stable API.
The script rejects incomplete or unexpected responses and preserves the last
successful snapshot. Check the workflow logs if the update fails. The snapshot
reflects what GitHub exposes publicly, including anonymized private counts if
you have enabled that setting. Review your GitHub contribution visibility
settings before publishing.

The workflow builds an artifact and does not deploy it. Configure your hosting
provider and custom domain separately.
