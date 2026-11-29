---
topic: app-size-too-big
author: "Chiamaka N."
location: "Port Harcourt"
date: "2026-11-29"
is_solution: false
---

Start with the images — they are almost always the biggest part of the download. Compress every photo, serve them in WebP, and only load the ones the user actually scrolls to. Then switch to an Android App Bundle so the Play Store sends each phone only the files it needs instead of the whole 90MB. After that, check your libraries: one unused SDK can add 10MB on its own. I have seen a 90MB app drop below 40MB from those three steps alone.
