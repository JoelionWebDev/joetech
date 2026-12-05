---
topic: app-offline-mode
author: "Mariam A."
location: "Abuja"
date: "2026-12-05"
is_solution: false
---

Keep it simple: store orders in a local database on the phone, mark each one as unsynced, and sync in order when the network returns. Give every order a unique ID on the phone so the server never creates duplicates. For conflicts, last-write-wins is fine for orders, but show the agent a message if their order changed on the server. And always show a clear 'synced' or 'waiting to sync' status — agents need to see it, not guess.
