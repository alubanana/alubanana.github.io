---
title: Match Prediction and Draft Analysis in Professional League of Legends
description: Six years ago we tried calling the winner from the draft. After BLG won Worlds, I reopened the old project with a more practical question—can we guess who the other team picks next?
date: 2020-12-06
updated: 2026-11-30
kind: Project story
---

I started playing League and following pro games right after moving to New York in 2019. The next fall, when my classmates and I had to pick a course project, Worlds happened to be on. Since we were all watching the games anyway, turning pro match data into a class assignment felt like the obvious excuse.

That project sat untouched in a folder for six years. A while back, it came up again in conversations with friends in the industry, and not long after, BLG won Worlds. I finally dug up the old report and notebook, mostly out of curiosity: looking back six years later, did our student model actually hold up? And if I rebuilt it today, what could we genuinely learn from those games?

## Why we picked League

Anyone who watches pro League knows half the fun happens before minions even spawn—those few minutes of bans and picks where everyone argues over whether two champions actually pair well, what the other side might counter with, and whether a pocket pick is being ignored. That draft-stage debate is what pulled us into the topic in the first place.

Our 2020 approach was straightforward: group champions that played similarly in pro matches, count how many of each type each side drafted, and try to predict who would win. Clustering had one convenient perk—it let us compare drafts even when all ten champions were different. The catch was obvious: the model had no idea who was piloting the champion or what lane matchup they were walking into. [Our original 2020 article](__ORIGINAL_LOL_URL__)

## How good was 56.2%?

In the original report, our best lineup model got 56.2% of games right. Back then, handing in a class assignment, that looked decent enough. Reopening the notebook and checking a dead-simple baseline was a bit humbling: on those exact same 1,273 test games, blindly picking blue side every single time would have been right 55.2% of the time. After all the clustering and model tuning, we had called 13 extra games correctly.

There is also a number near 99% sitting in that report, which was a completely different exercise—it fed in post-game gold and kill totals. During draft, none of those numbers exist yet.

Still curious, I reran the original data with a proper chronological split: train only on earlier matches and test on 1,621 games from August through November. The result was even blunter. Knowing the two teams' prior records alone called 62.3% of winners; adding the specific champions and roles actually pulled accuracy down to 59.0%. Trying three earlier test windows told the same story—the draft lineup never consistently improved on team history.

## Switching questions: what will they pick next?

When I talked through how data could actually help a coach, my first instinct was still inward-looking: what our players are comfortable on, and how our five picks fit together. Then we hit the real gap—what about the other side of the table? Our 2020 model waited until all ten champions were locked in before saying anything. When you're sitting on first pick, all five slots across from you are still blank.

So this time I switched questions. Starting from an empty draft board, knowing what's strong on the patch and what the opposing players like to play, can we guess their next move before their timer even starts?

Take Game 3 of the BLG–Gen.G final. The series was tied 1–1; Gen.G opened with Ambessa, and BLG answered with Jax and Vi. Watching it back, the question I wanted to test was simple: if Gen.G opened with someone else, would the model still keep Jax near the top of BLG's shortlist? That's why I built this board—you can keep the real draft on one side and branch off with your own pick on the other. [Replay Game 3](/site-assets/league-draft/index.html?lang=en#replay) · [Practice against the model](/site-assets/league-draft/index.html?lang=en#demo)

## How the new draft model actually works

Under the hood, the board doesn't use a black-box neural net—it combines a **draft rules engine** with a **conditional softmax model** that fits separate weights for picks and bans:

- **Filter to legal moves first**: the state machine removes champions already picked or banned in the current game, plus any champions locked out from earlier games in the series, so probabilities are only computed over what can actually be clicked on that turn.
- **Combine four kinds of prior evidence**: using only games completed before that turn, the model weighs **patch-wide presence**, **team and player champion histories**, **open roles still left on the board**, and **historical co-picks and responses** to the champions already revealed, then turns those scores into next-move probabilities.

The expanded version trains on 2,138 pro games across five major regional leagues and three international tournaments. On 340 held-out Worlds decisions, the champion a team actually picked or banned landed in the model's top five guesses 50.6% of the time, compared with 36.5% for a baseline using patch and team frequencies alone. On an entirely held-out MSI tournament (71 games), top-five hit rate was 42.3% versus 32.2% for the frequency baseline.

## Does a model like this even make sense?

Even after finishing the board, I kept coming back to a nagging doubt: in real pro play, is a draft model actually necessary?

Think of a coach like BLG's Daeny pulling out a Cassiopeia flex pick in a high-stakes series. Moves like that come from scrim reads, mind games, and catching an opponent off guard—none of which exists in public match logs, so no statistical model is going to invent it. Worse, when two cross-region giants like BLG and Gen.G meet at Worlds, they may play each other only once on that entire patch; there is no direct head-to-head training data. All a model can really do is stitch together indirect clues: the current patch, how this particular Worlds meta is shifting, each team's preferred style, and the players' historical champion pools. Blending all of that is messy, and blind spots are unavoidable.

Thinking it through, though, actually made the tool's real role clearer: **it isn't there to invent genius curveballs for a coach.** It's there to lay the expected, textbook responses on the table first. The real coaching edge starts right after you know what the default script looks like—deciding when to play into it and when to break it. Whether an alternate pick would have flipped the win is still beyond what I can calculate. But for the exact "what if they hadn't first-picked that?" argument every fan has during draft, it finally gives me a real table to test ideas against.

[Model and test results](/site-assets/league-draft/index.html?lang=en#method) · [Board source code](/site-assets/league-draft/source.zip) · [Original team report (PDF)](https://github.com/alubanana/League_of_League_Ban_Pick_Analysis/blob/master/BA_Final_Project_Report_Group7.pdf)
