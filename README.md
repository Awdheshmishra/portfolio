# Awdhesh Mishra — Portfolio

Personal portfolio built with React and Vite. It includes a responsive layout,
project filters, animated section reveals, an updated profile photo and resume,
and links to deployed projects.

## Run locally

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Deployment

The project is configured for Vercel and Netlify. Both build with
`npm run build` and publish the generated `dist/` directory (`vercel.json` and
`netlify.toml`).

Search metadata, Person structured data, `robots.txt`, and `sitemap.xml` are
included for the deployed portfolio URL.

## Project structure

```text
public/
  assets/
    images/
      projects/       Project cover illustrations
    resume/           Current downloadable resume
src/
  components/         Portfolio sections and navigation
  data/               Profile, project, and skill content
  App.jsx             Page composition and shared scroll effects
  main.jsx            React entry point
  styles.css          Responsive design system and page styles
index.html             Vite HTML entry
vite.config.js         Vite configuration
vercel.json            Production deployment settings
netlify.toml           Netlify build and publish settings
public/robots.txt      Crawler access rules
public/sitemap.xml     Public page sitemap
```

## Featured projects

- [ApnaBuddy](https://apnabuddy.vercel.app/) — campus-first peer-to-peer
  rental marketplace.
- [Infinity](https://free-yt.vercel.app/) — installable video discovery app.
- [NepCart](https://npcart.vercel.app/) — MERN e-commerce application.
- [Climate Intelligence Hub](https://climate-frontend-i8x6.onrender.com/) —
  weather insights and environmental forecasts.
- [Fake News Detector](https://github.com/Awdheshmishra/fake-news-detector-1) —
  MERN application with role-based access and Redux Toolkit.
