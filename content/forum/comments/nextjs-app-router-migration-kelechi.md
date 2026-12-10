---
topic: nextjs-app-router-migration
author: "Kelechi D."
location: "Onitsha"
date: "2026-12-10"
is_solution: false
---

I did this migration on my own portfolio site first, before touching any client work. The biggest surprise was that the old pages still worked through the migration — I moved one route at a time, starting with the simplest page, and the site stayed live throughout. What broke for me was my old data fetching: anything using getServerSideProps had to be rewritten, and that took longer than I planned. My advice: migrate a copy, not the live site, and budget twice the time you think.
