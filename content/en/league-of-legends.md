---
title: Match Prediction and Draft Analysis in Professional League of Legends
description: In 2020 we tried to call the winner from the draft. After BLG won Worlds, I went back to the project with a different question about the next pick.
date: 2020-12-06
updated: 2026-11-30
kind: Project story
---

I started playing League and watching pro games in 2019. Twice in recent interviews, the conversation came back to a League of Legends project I did at Columbia. Then BLG won Worlds, and I found myself digging up the old assignment. Six years on, what could we actually work out from those games?

## Why we picked League

Worlds was on when my classmates and I were choosing a course project in 2020. We all followed the game. You could spend the whole draft talking about which champions worked well together, what the other team might pick as a counter, or whether everyone had overlooked a good option.

We grouped champions that played similarly in professional matches. Then we counted how many of each type a team had picked and tried to call the winner. That gave us a way to compare drafts even when all ten champions were different. It also meant the model had no idea who was playing a champion or who they would face in lane. [Our original 2020 article](__ORIGINAL_LOL_URL__)

## How good was 56.17%?

Our best lineup model got 56.17% of games right. When I reopened the notebook, I found a simpler comparison. On those same 1,273 test games, you could have picked blue every single time and been right 55.15% of the time. After the clustering and all the models we tried, we’d called 13 extra games correctly.

There’s also a number close to 99% in the report. That was a separate experiment using gold and kill totals from completed matches. At draft time, you don’t have any of those numbers yet.

I went back to the original data and split it by date, training on earlier games and setting aside 1,621 games from August through November. Knowing the two teams’ previous results was enough to call 62.31% of the winners. Adding the champions and their roles brought that down to 58.98%. The lineup didn’t consistently help across three earlier test periods either.

## What will they pick next?

In a recent conversation about what data could do for a coach, my first thoughts were all about our own team: which champions our players knew well and how the five picks would fit together. Then we got to the other side of the table. Our old model needed all ten champions before it could say anything. When you have first pick, all five slots across from you are still empty.

That’s what I wanted to try this time. Say I start a draft from scratch. I know what’s popular on the patch and which champions the opposing players like. Before their turn comes up, can I guess who they’ll take?

Take Game 3 of the BLG–Gen.G final. The series was tied 1–1. Gen.G opened with Ambessa, and BLG took Jax and Vi. If Gen.G opened with someone else, would the model still put Jax near the top of BLG’s list? That’s the situation I built the board for. It keeps the actual draft alongside the one I want to try. [Replay Game 3](/site-assets/league-draft/index.html?lang=en#replay) · [Practice against the model](/site-assets/league-draft/index.html?lang=en#demo)

The model draws on 2,138 pro games across five regional leagues and three international events. On 340 held-out Worlds decisions, the champion a team actually picked or banned was among its first five guesses 50.6% of the time. Going by patch and team frequencies alone gave 36.5%. That measures how well I can anticipate the next move. Whether a different pick would have won the game is still an open question.

[Model and test results](/site-assets/league-draft/index.html?lang=en#method) · [Board source code](/site-assets/league-draft/source.zip) · [Original team report (PDF)](https://github.com/alubanana/League_of_League_Ban_Pick_Analysis/blob/master/BA_Final_Project_Report_Group7.pdf)
