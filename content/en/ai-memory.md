---
title: AI conversation memory
description: A local tool that tracks which conversations and notes have changed since the last review.
date: 2026-10-27
---

When I resume a project in a new conversation, it’s easy to miss a file that changed since the last discussion. This tool stores the last version read for each source and lists new or changed material on the next scan.

## When a file changes

The public example starts with two fictional sources awaiting review. Recording both as read clears the queue. Editing one puts it back in the queue. Submitting its earlier reading record then fails the version check.

![Versions and reading status for the two sample sources](/site-assets/ai-memory.png)

## Running locally

Run `python demo.py` in the project repository to reproduce the example. The importer reads JSONL conversations incrementally. SQLite stores file offsets and deduplication indexes, and SHA-256 identifies source versions. A separate, editable topic file holds decisions, progress and open questions.

[Development note on conversation records and current state](/notes/conversation-memory/)
