---
title: League of Legends Draft Rehearsal
description: Replay Worlds 2026 drafts, practice against a model and compare the next moves after an alternate pick.
date: 2020-12-06
updated: 2026-11-27
kind: Project revisit
---

A Columbia University course team project from 2020, followed by a temporal reanalysis and an interactive draft rehearsal for Worlds 2026.

## 2026 Worlds draft rehearsal

[Compare two draft branches](/site-assets/league-draft/index.html#replay) · [Method and backtests](/site-assets/league-draft/index.html#method) · [Download source and README](/site-assets/league-draft/source.zip)

The demo opens just before BLG’s final pick in Game 3 against Gen.G. It applies the series restrictions and ranks the available champions using 94 pre-final Worlds games on patch 26.20. Each candidate shows its patch and team evidence. You can try the pick with an adjustable practice timer or start a new BO1, BO3 or BO5 draft.

**Play vs model** starts from an empty board. Choose BLG or Gen.G, then take your turns while the model predicts and samples the other team’s picks and bans. The forecast updates with the draft state and uses team and roster history from earlier professional games.

**Replay comparison** opens at Gen.G’s first pick in Game 3. Replace the recorded pick in one branch and compare BLG’s five most likely responses side by side. Each branch shows the recorded next move for reference and the available history behind its forecast. You can move to another turn in any of the four games.

The expanded dataset covers 2,138 games from five regional leagues and three international events. On the same 340 held-out Worlds turns, the expanded model lowered log loss from 3.17 to 3.06. Top-five retrieval moved from 52.1% to 50.6%, compared with 36.5% for the version-and-team frequency baseline. On an earlier-patch-to-MSI transfer test, the expanded model retrieved 42.3% in the top five, compared with 32.2% for the frequency baseline. The demo uses the expanded model, selected by log loss on validation series before the Worlds test.

The 2020 team project used PCA and clustering on professional match statistics, then tested match prediction from completed lineups. When I re-ran the 2020 data with chronological splits in November 2026, champion features did not consistently improve on a team-history baseline. The draft rehearsal takes the next step by asking what evidence is available before the lineup is complete. I built this update with AI assistance.

## 2020 team project

The figures below come from the original final report.

## Prediction tasks

| Task | Inputs | Result |
|---|---|---|
| Match-statistics prediction | Gold, kills and objectives, including post-match information | Approximately 97–99% test accuracy |
| Composition prediction | Counts of champion groups selected by each side | Approximately 52–56% test accuracy |

The first task includes information available only late in or after the match, which helps explain its high accuracy. A pre-match model needs to remove those fields and be evaluated again.

## Data preparation

The source was Oracle's Elixir's 2020 professional match data: 77,424 rows and 105 columns. A match normally includes ten player rows and two team rows.

Team records were combined by match, leaving 6,369 matches after cleaning. Player statistics were aggregated by champion for dimensionality reduction and clustering.

## Champion clusters

The team aggregated 54 features separately in wins and losses to produce 108 features. Four principal components retained 94.05% of variance, followed by K-Means clustering.

The final report selected 20 regular clusters plus fallback label 20 for champions outside those clusters. The encoding therefore has 21 positions. Summing the five one-hot vectors per team and concatenating both sides produces 42 composition features.

The repository contains multiple experiments. The win/loss grouping section in `pca_cluster.py` uses ten groups; this page follows the final report and Appendix B's 20-plus-one definition.

![Champion clusters from the original project](/images/lol/lol5.png)

## Model results

Test accuracy recorded on pages 3–4 of the final report:

| Model | Match statistics, including post-match information | Composition |
|---|---:|---:|
| Lasso logistic regression | 98.81% | 53.74% |
| Decision tree | 98.18% | — |
| SVM | 99.13% | 51.85% |
| KNN | 96.86% | 52.79% |
| Random forest | 99.06% | 54.17% |
| Neural network | 98.74% | 56.17% |

The composition model retains group counts rather than individual champions, positions or pick order. Results use a single random split, so differences between models still need stability checks.

## Evaluation improvements

- Define separate pre-match, ten-minute and fifteen-minute tasks, each using information available at that time.
- Hold out matches by time or patch. Fit champion aggregates, scaling, PCA and clustering inside the training window.
- Add roles, champion identities, patches, teams and player history. Compare a team-strength baseline with the added value of composition.
- Compare multiple time windows using AUC, log loss and probability calibration. Report sample sizes and uncertainty for sparse matchups.

## Group matchups

The project also counted historical win rates between champion groups to explore alternatives during pick/ban. Those counts are affected by teams, players, patches and sample sizes. Assessing a pick's effect requires additional controls.

## Materials

- [Repository](https://github.com/alubanana/League_of_League_Ban_Pick_Analysis)
- [Final report](https://github.com/alubanana/League_of_League_Ban_Pick_Analysis/blob/master/BA_Final_Project_Report_Group7.pdf)
- [PCA and clustering](https://github.com/alubanana/League_of_League_Ban_Pick_Analysis/blob/master/Code%20%26%20Data/pca_cluster.py)
- [R models](https://github.com/alubanana/League_of_League_Ban_Pick_Analysis/blob/master/Code%20%26%20Data/BA%20project%20predicting%20models.R) and [classification notebook](https://github.com/alubanana/League_of_League_Ban_Pick_Analysis/blob/master/Code%20%26%20Data/Prediction_model_SVM_KNN_NN.ipynb)
- [Full original article and Chinese translation](__ORIGINAL_LOL_URL__)
