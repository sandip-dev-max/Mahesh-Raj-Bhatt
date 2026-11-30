# Mahesh Raj Bhatt — Academic Portfolio

<<<<<<< HEAD
=======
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

## Easy blog updates (no code changes)

To add or update a post, your brother only needs to edit a blog text file, add
the photo, and push the changes to GitHub. He does not need to edit website
code.

### Add a new post

1. In VS Code, open `content/blog/_new-post.mdx.template`, choose **Save As**,
   and save a copy in the same folder with a simple name ending in `.mdx`.
   For example: `bridge-inspection.mdx`. The filename becomes the post's web
   address: `/blog/bridge-inspection`.
2. In the new file, replace the example title, date, one-sentence summary, and
   article text. Keep the `published: true` line. The article can be plain
   paragraphs; use `##` before a line to make a section heading.
3. Copy the cover photo into `public/blog/`. Change the `coverImage` line to
   the photo's filename. For example, if the photo is `bridge.jpg`, use
   `coverImage: "/blog/bridge.jpg"`. If the post should have no photo, delete
   the `coverImage` line.
4. Save the files. In GitHub Desktop, review the changed files, enter a short
   summary such as `Add bridge inspection blog`, then choose **Commit to main**
   and **Push origin**.

If the GitHub repository is connected to Vercel, the site will rebuild and
publish the new post automatically after the push finishes.

### Update or hide a post

- To edit a post, open its `.mdx` file in `content/blog/`, make the changes,
  save, then commit and push.
- To replace its photo, add the new photo to `public/blog/` and update the
  `coverImage` filename in the post.
- To hide a post without deleting it, change `published: true` to
  `published: false`, then commit and push.

The file `_new-post.mdx.template` is only a starting template; it is not shown
on the website. Posts are discovered automatically, so there is no need to
edit a React component or any other website code.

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
>>>>>>> ed9e3c8 (updated)
