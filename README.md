# Ayush Sharma, portfolio

A portfolio for SDE internship applications. Next.js 16, React 19, TypeScript and plain CSS on top of Tailwind's reset.

## Run it

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` to the live address before release. It is used for canonical links, the sitemap and share previews.

## Where things live

| To change | Edit |
|---|---|
| Projects on the home page and their own pages | `lib/content/projects.ts` |
| About facts, skills, merged pull requests | `lib/content/about.ts` |
| Name, links, resume file | `lib/content/profile.ts` |
| Colours, type and layout | `app/globals.css` |
| The red light opening | `app/intro.ts` starts it, the `data-intro` rules in `app/globals.css` draw it |
| The scroll animations | `components/reveal.tsx` starts each `data-r` block once, `components/words.tsx` splits text, the `data-r` rules in `app/globals.css` draw them |
| Moving between pages | `components/morph.tsx` pairs pictures and titles, the `::view-transition` rules in `app/globals.css` set the speed |
| Photos, props, screenshots | `public/me`, `public/props`, `public/work` |
| Link preview image | `app/opengraph-image.png` |

Adding an entry to `projects.ts` creates its card, its page at `/projects/<slug>` and its sitemap line.

To replace the resume, put the new PDF in `public/` and update `resume` in `profile.ts`.

`docs/` and `project-content/` hold notes from earlier versions of the site.
