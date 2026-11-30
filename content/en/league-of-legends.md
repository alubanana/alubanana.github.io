---
title: League of Legends Draft Rehearsal
description: All four BLG–Gen.G drafts from Worlds 2026, with alternate picks and practice against a model.
date: 2020-12-06
updated: 2026-11-30
kind: Project revisit
---

## BLG vs. Gen.G · Worlds 2026 final

The board follows the recorded picks and bans from all four games. At each decision with a move still to come, it compares the actual pick or ban with an alternative and ranks the five most likely next moves. [Draft practice](/site-assets/league-draft/index.html?lang=en#demo) opens at the last pick of Game 3, with an option to start a fresh game against the model.

The expanded model uses draft histories from 2,138 professional games across five regional leagues and three international events. Each forecast uses only earlier matches and draft decisions. The table shows how often the actual pick or ban appeared in the top five.

| Test set | Patch and team frequency | Expanded model |
|---|---:|---:|
| 340 held-out Worlds decisions | 36.5% | 50.6% |
| All 71 MSI games, trained on earlier patches | 32.2% | 42.3% |

The earlier model retrieved 52.1% of the Worlds decisions in its top five. The expanded model scored slightly lower on that measure and assigned better probabilities overall. Log loss fell from 3.17 to 3.06. [Methods and backtests](/site-assets/league-draft/index.html?lang=en#method) · [Source and README](/site-assets/league-draft/source.zip)

## How much did the lineup add?

In our 2020 Columbia course project, we predicted match winners from the champion groups on each team. Our best lineup model reached 56.17% accuracy. Always picking blue would have scored 55.15% on the same 1,273 games saved in the notebook. The model got 13 more games right.

In November 2026, I reran the experiment on the original match data in chronological order. I trained on January–June 2020, selected the settings on July, then refit on January–July. The table covers the remaining 1,621 games from August through November. Each team's record includes only games played before the match date.

| Pre-match input | Winner accuracy | Log loss (lower is better) |
|---|---:|---:|
| Always predict blue | 52.99% | 0.6914 |
| Team history | 62.31% | 0.6499 |
| Team history + champion groups | 61.75% | 0.6573 |
| Team history + champions and roles | 58.98% | 0.6692 |

Team history alone performed best on this test. The lineup features also gave inconsistent gains in three earlier windows. The draft board predicts a team’s next pick or ban during the draft.

## The 2020 course project

The original team report covered 6,369 games. We summarized 54 statistics per champion separately for wins and losses. The first four principal components explained 94.05% of the variance. Each team's lineup had 21 group counts, for 42 features in total.

A separate experiment used gold, kills and objectives from completed games. Logistic regression reached 98.81% test accuracy and SVM reached 99.13%. Those statistics were available only after draft time.

[Team repository](https://github.com/alubanana/League_of_League_Ban_Pick_Analysis) · [Final report (PDF)](https://github.com/alubanana/League_of_League_Ban_Pick_Analysis/blob/master/BA_Final_Project_Report_Group7.pdf)
