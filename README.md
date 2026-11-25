# Mahesh Raj Bhatt — Academic Portfolio

A responsive academic portfolio built with **Next.js App Router, TypeScript, Tailwind CSS, and local Markdown/MDX**. The blog is file-based and statically generated: no CMS, database, or backend service is required.

## Included

- Home, About, Research, Publications, Blog, and article pages.
- A clean white / charcoal / restrained-orange visual system with a large two-column portrait hero inspired by the supplied reference.
- Responsive navigation and mobile-specific hero composition.
- The supplied biography, education, employment history, courses, supervision, professional work, memberships, awards, projects, and all 15 supplied publications.
- Three clearly marked sample blog articles with image-led article previews; replace these with approved writing when ready.
- Supporting structural-engineering fieldwork imagery for Research, Publications, and sample blog previews.
- Local MDX blog discovery, frontmatter, tags, cover image support, rich Markdown, related article support, and published/draft filtering.
- Per-page metadata, Open Graph image, Person and ScholarlyArticle JSON-LD, `sitemap.xml`, `robots.txt`, and custom 404 page.
- Vercel-ready static generation for all published blog articles.

## Before publishing — important profile details

Some contact and visual information was not supplied, so it has intentionally **not** been invented:

1. The supplied portrait is installed at `public/images/mahesh-raj-bhatt.png` and is used in the homepage hero. Replace this file with an approved, higher-resolution portrait (keep the same filename) if a larger source becomes available.
2. Add a verified professional email and official Kathmandu University profile URL in `data/profile.ts` (`email` and `institutionalUrl`).
3. Set `NEXT_PUBLIC_SITE_URL` to the actual production domain in Vercel and in local `.env.local`.
4. The three articles currently in `content/blog/` are clearly marked `sample: true` and contain demonstration copy only. Replace them with approved writing, or set `published: false`, before launch.
5. Confirm spellings, dates, publication metadata, and permissions with the profile owner before the site is made public.

The supplied publication data did not include a link for every item. The site only links the entries for which a URL was provided.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
# Edit NEXT_PUBLIC_SITE_URL in .env.local
npm run dev
```

Open `http://localhost:3000`.

Build and test the production bundle:

```bash
npm run build
npm run start
```

## Add a blog article in VS Code

1. In VS Code, open the project folder.
2. Create a new file inside `content/blog/`, for example `seismic-design-notes.mdx`. Use a URL-friendly filename; it becomes the article slug (`/blog/seismic-design-notes`).
3. Add frontmatter at the very top:

```mdx
---
title: "Your article title"
date: "2026-11-25"
category: "Research notes"
excerpt: "A concise summary used on the blog index and in search previews."
coverImage: "/blog/your-cover-image.jpg"
tags: ["structural engineering", "teaching"]
published: true
sample: false
relatedSlugs: ["starting-a-structural-engineering-notebook"]
---

## A section heading

Write the article using Markdown. **Bold**, *italic*, lists, quotations, links, and images are supported.

![Descriptive image alt text](/blog/your-figure.jpg)

[An external reference](https://example.org)
```

4. Put any cover or article images in `public/blog/`. Reference them from MDX using a root-relative path such as `/blog/your-cover-image.jpg`.
5. Set `published: true` to publish. Set it to `false` (or omit it) to keep the file out of the public site. The `sample: true` flag adds a visible sample label.
6. Save, preview locally with `npm run dev`, then commit and push the changes to GitHub.

The article list and static article routes are discovered from the `.md` / `.mdx` files at build time. You do not need to edit a React component to publish an article. Related article slugs are optional and must match another published filename without its extension.

### Edit or unpublish an article

Edit the corresponding `.mdx` file. To temporarily hide it, set `published: false`. To remove it entirely, delete the file and commit the change.

## GitHub and Vercel deployment

1. Create a GitHub repository and push this project:

```bash
git init
git add .
git commit -m "Initial academic portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
git push -u origin main
```

2. In Vercel, choose **Add New → Project**, import the GitHub repository, and keep the detected Next.js settings.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` with the final canonical website URL, for example `https://maheshrajbhatt.com` (use the real domain you own/control).
4. Deploy. Vercel will run the Next.js build and generate the published article pages.
5. Future article edits: commit and push to the connected branch. Vercel automatically builds and deploys the updated site.

No database, CMS, API route, or server configuration is needed for the blog.

## Project structure

```text
app/
  about/page.tsx
  blog/page.tsx
  blog/[slug]/page.tsx
  publications/page.tsx
  research/page.tsx
  globals.css
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  blog-card.tsx
  hero.tsx
  publication-list.tsx
  section-heading.tsx
  site-footer.tsx
  site-header.tsx
data/
  profile.ts
  publications.ts
content/blog/
  *.mdx
lib/
  blog.ts
public/
  blog/
  images/
  og-image.svg
```

## Content and implementation notes

- Academic content is centralized in `data/profile.ts` and `data/publications.ts`.
- The employment dates and designations, course names, publication titles, author strings, years, and venues follow the supplied brief.
- The research page only describes the two supplied projects and their stated roles / investigators.
- Publication links are external links opened in a new tab. No DOI values or missing links have been fabricated.
- The website uses a static filesystem-based blog. Published article pages are enumerated with `generateStaticParams()`.
- The `example.com` fallback in metadata, sitemap, and robots is only a safe development default. Set `NEXT_PUBLIC_SITE_URL` before production deployment.
