# Course Load Planner

A Next.js App Router project for planning the four first-semester CIT-U computer engineering courses from the lecture deck. Each card toggles its own enrollment. Search matches course codes and titles and keeps each card's enrollment as results change.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [the courses page](http://localhost:3000/courses/). Enrollment starts fresh on a full reload.

## Build and deploy

`npm run build` writes the static export to `out/`. The included Pages workflow sets the Next.js base path from the repository's Pages settings, builds the export, and publishes `out/`. Select **GitHub Actions** under the repository's **Settings → Pages** to enable the workflow.
