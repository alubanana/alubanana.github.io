---
title: AI conversation memory
description: A local tool built to stop new AI chats from missing files I just edited—by tracking read versions and flagging changes.
date: 2026-10-27
---

When you work with AI on long-running projects across dozens of threads, the most frustrating failure mode isn't the model's reasoning—it's editing a note yesterday, opening a fresh chat today, and watching it keep working off an outdated assumption because nobody noticed the file changed.

I built this local tool to fix that specific itch. It keeps track of the exact version of each source that was last reviewed, scans for whatever is new or modified, and surfaces only the delta—instead of guessing or dumping an entire archive back into the prompt.

## What happens when a file changes

The public example walks through a simple cycle with two fictional notes. On the first scan, both land in the review queue. Once both are read and signed off, the queue clears. Edit one of them, and it pops right back into the queue—and if you try submitting the old reading record again, the version check rejects it so fresh changes can't quietly slip past as "already handled."

![Versions and reading status for the two sample sources](/site-assets/ai-memory.png)

## Running it locally

Run `python demo.py` in the repository to watch the whole sequence run locally. Under the hood it stays deliberately plain: JSONL conversations import incrementally, SQLite handles file offsets and deduplication, and SHA-256 hashes pin down source versions. Decisions, progress, and open questions live separately in plain editable topic files so I can read or tweak them directly too.

[Development note on conversation records and current state](/notes/conversation-memory/)
