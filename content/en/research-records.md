---
title: Sources and updates in technology research
description: How I keep primary sources, experimental caveats, and my own changing judgments cleanly separated.
date: 2026-11-01
kind: Development note
---

When you track a fast-moving field over months or years, the hardest thing to preserve isn't the latest headline—it's why you believed what you believed six months ago. If you just overwrite your notes every time new news lands, you quickly lose track of whether the technology actually moved or your own bar quietly shifted.

While building the [research radar](/projects/tech-research/), I separated primary sources, experimental conditions, and personal judgments, and made every build keep a snapshot of prior versions.

## Separating event dates from review dates

Every entry records three things: the original link, the event date, and the review date. The event date is when a paper came out or a company made an announcement; the review date is when I actually read it—so stumbling across last year's paper today never masquerades as breaking progress.

Each record also notes whether I read the full text or only the abstract. Anything skimmed stays marked as an abstract until I go back for a full read.

## Keeping results attached to their conditions

A bare headline like "20% better accuracy" tells you almost nothing on its own. Paper entries keep the task, subjects, sample size, and baseline right next to the result so every takeaway stays scoped to what was actually tested. Company demos, independent evaluations, and production deployments are tagged as distinct types of evidence too.

Holding results and conditions together cuts down on summary drift and makes comparing studies within the same direction much cleaner.

## Keeping raw evidence separate from my take

Each assessment breaks out the event definition, supporting evidence, counterevidence, and the next signal worth watching. Keeping facts in one slot and interpretation in another makes it easy to audit later whether the world changed or my reasoning missed something.

Whenever new evidence arrives or conditions shift, the assessment gets revisited. Manual scenario estimates also save their priors and scores so I can still explain why the output moved two weeks later.

## Snapshotting every version

Each build saves the question definition, evidence, sources, and judgment together as a dated version—updates create a new snapshot while keeping older inputs intact.

Putting two versions side by side makes it obvious whether a shift came from fresh evidence, a redefined question, or a change in personal judgment. The public demo currently uses a fixed snapshot through November 1, 2026, with full technical reviews, incremental checks, and weekly scans each keeping their own dates.
