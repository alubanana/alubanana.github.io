---
title: Conversation records and current state
description: Why I split raw notes, message indexes, and current state into three layers—and added version checks on top.
date: 2026-10-27
kind: Development note
---

Working with AI across long-running projects runs into a predictable tension: you want to keep the exact original wording (so you can verify what you actually meant months later), while still needing a short snapshot of where things stand right now. Those two things change at completely different speeds, and stuffing them into one rolling summary turns messy fast.

For the [memory tool](/projects/ai-memory/), I split storage into three layers and put a version check on top so importing files, noticing edits, and updating conclusions stay cleanly separated.

## Why three layers

| Layer | Purpose |
|---|---|
| Original material | Keep exact wording intact whenever I need to verify what was actually said |
| Message index | Track source paths, offsets, and incremental import state |
| Current state | Hold recent decisions, active progress, and open questions for fast pickup |

When a project changes direction, I update the current state—while the earlier discussion stays untouched so I can still trace why I changed my mind.

## Why version checks matter

Relying on timestamps or vague "already read" flags breaks quickly once files keep evolving. Instead, every source gets a SHA-256 fingerprint, and every reading record points to a specific source ID plus that exact hash. The moment a file changes, the next scan puts it straight back into the review queue.

When a reading record is submitted, the tool checks the hash again. If the file changed in the meantime, the stale record is rejected so fresh edits can't silently pass as "already handled."

## Separating indexing from actually reading

The scanner only surfaces what changed—it doesn't guess what the change means. Updating state is a separate step: read the diff, decide whether it alters any prior conclusion, update the state files, and log which source versions and outputs were involved.

That keeps three checks distinct: was the file imported, was this exact version read, and was current state updated? Running an index refresh never gets mistaken for understanding what changed.

## What the public example shows

The repository walks through the full loop with two fictional notes: initial scan into the queue, signing off both versions to clear it, then editing one note and submitting the old reading record to watch version validation block it.

Raw text, indexes, and state all stay as plain local files, with SQLite tracking file offsets and deduplication so every import step stays easy to inspect.
