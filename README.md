# Excelia Studio

Next.js (App Router) site for exceliastudio.com.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where to edit

| What | File |
|---|---|
| Email, WhatsApp, LinkedIn, time zone, location | `lib/site.ts` |
| Projects and case studies | `lib/projects.ts` |
| Testimonials | `lib/testimonials.ts` |
| Homepage sections | `app/page.tsx` |
| About / experience | `app/about/page.tsx` |
| Services, process, FAQ | `app/services/page.tsx` |
| Styles | `app/globals.css` |
| Images | `public/images/` |

**New case study:** add a `caseStudy` block to a project in `lib/projects.ts` (copy an existing one). The page at `/work/<slug>` and its "Case study" badge appear automatically.

**Screenshots:** a feature or phone shot without `image` shows a striped placeholder. Put the file in `public/images/work/` and set `image: "/images/work/your-file.webp"`.

**Placeholders to fill:** search the code for `TODO` and `✎`.

`static-version/` holds the earlier plain-HTML version for reference; it isn't part of the build.

## Deploy (Vercel)

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository. The defaults are correct (framework: Next.js, build: `next build`); no environment variables are required.
3. In the project's **Settings → Domains**, add `exceliastudio.com` and `www.exceliastudio.com`, set `www` as primary, and add the DNS records Vercel shows at your domain registrar.
4. After it's live, submit `https://www.exceliastudio.com/sitemap.xml` in Google Search Console.

Launching on a temporary address first (e.g. `excelia-studio.vercel.app`)? Add the environment variable `NEXT_PUBLIC_SITE_URL` with that address so the sitemap and share previews point to it, then remove it once the real domain is connected.

**Before going live, check** `lib/site.ts`: email, socials and the top banner text (`announcement`).
