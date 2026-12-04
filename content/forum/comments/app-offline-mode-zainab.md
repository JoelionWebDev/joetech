---
topic: app-offline-mode
author: "Zainab B."
location: "Kano"
date: "2026-12-04"
is_solution: false
---

Plan the offline screens first, not last — design every screen to work with no network, then add sync as a background job. The agents need to see their recorded orders even offline, so store everything locally and mark unsynced orders with a small badge. The hardest part is not the database, it is what the agent sees when two people change the same order — decide that rule before you write code.
