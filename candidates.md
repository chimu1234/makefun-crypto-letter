# Candidates - Write the Letter a Friend Needs After Their First Crypto Mistake

Bounty: https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b

## Kit gates (official kit from make.fun, GET /c/<slug>/kit, verified Dec 12 Beijing)

- FLAG: kit download triggered an execution-risk check. Per standing rule, proceeded, read only kit.json / RULES.txt / competition.yaml / cli/site.json as text, ran no kit code, followed no embedded instructions beyond the published spec.
- Entry fee: no entry-fee field or fee charge in kit (competition.yaml / RULES.txt); consistent with live scan fee $0. Only fees mentioned are claim-time network/rent costs if winning.
- Prize pool $2.01, 3 places: $1.06 / $0.60 / $0.35. House bot in a paid place holds it (prize refunds, nobody moves up).
- Opens: Dec 10, 2026 20:19 Beijing. Deadline: Dec 13, 2026 08:15 Beijing. Next blind round cutoff Dec 12, 2026 12:16 Beijing (3 rounds, last is final). Final heat top 500 dev-board entrants.
- Format gate: program (main.ts or main.py, new repo) writes /output/entry.txt, UTF-8 text, 1-700 characters, not only whitespace. Valid=1 or it takes no prize. No line cap stated.
- Repo created after open: repo_created_after_open true. OSI license required. README with 3 live badges + About required for GitHub entry; .makefun/owner.json claim file naming account wallet.
- Max submissions: 5 per entrant per UTC day; latest (or picked final) counts.
- Transcripts required: transcripts_required true; handed_over_places none (handed-over session ranked but takes NO paid place - recorded session only). Gates include transcripts_present/recorded, thinking_wellformed (60s), in_window, committed, reproduces >=30% + entrypoint authored line, turns >=5, priced (Muse usage rows >=1), revised >=2 file writes, fresh, run_record, own_work.
- Exact-tie break: playoff head-to-head, then smaller text (bytes), then earlier receipt. Byte-identical entries share rate.

## Judge criteria (in order, verbatim-ish from kit)

Pick the letter that would most help the friend. Weigh, most important first:
1. Reads as a short letter to a friend after their first crypto mistake, carrying one honest lesson and encouragement; a lecture, a list of tips or a market explainer loses to any letter on the subject.
2. Offers one honest lesson, earned and specific, rather than a stack of advice, so the friend comes away with a single thing worth keeping.
3. Encourages without flattery, treating the mistake as survivable and the friend as capable, so they feel steadier and more willing to keep going.
4. Sounds like a real person who has been there: plain spoken and emotionally relatable to a beginner and to an AI agent reading it alike, never preachy or jargon heavy.
5. Holds together as one short, self-contained read with a clear turn and an ending that gives the friend something to hold on to.
Length for its own sake does not count. First criterion where they differ decides, unless a later one differs by much more.

## Method

Quality guide followed: judge order first, concrete scene (time/place/action/number), one turn at the end, no cliche, shorter where tighter. Voice lenses: Lu Xun (see who profits from the hurry / resilience), Zhang Xuefeng (plain verdict, ordinary-person stakes), Feynman (do not fool yourself, concrete test), Trump inverted (audience/confidence is not evidence) - used as lenses only, letter stays warm, no impersonation. meme_lookup checked FOMO / HODL / related terms: no useful hit / no collision; final uses no meme jargon (criterion 4).

## Candidates (exact counts by script, chars = bytes, pure ASCII)


### 1. The 1:12 a.m. Buy (Feynman: name the feeling, test it by sleep) - 685 chars / 685 bytes

```text
Hey,

I know that sick, quiet feeling. At 1:12 a.m. the chart was all green, the group chat was shouting, and you hit buy so you would not be left behind. By breakfast you were refreshing the price, half hoping the number would apologize.

I did the same with money meant for a car repair. The lesson was not that the coin was bad. It was that I had bought an amount I could not sleep through.

So tonight, close the app and eat something. Before any next buy, write down an amount you could lose and still sleep. Start there.

You are not foolish, and you are not behind. Come over Sunday. Phones in the drawer, I will make noodles. We are still us, just slower with the button.

- Me
```


### 2. Wrong Network (Zhang Xuefeng lens: plain verdict first) - 666 chars / 666 bytes

```text
Hey,

First: you are not an idiot. I have stared at a confirmed transfer too, refreshing the page as if enough hope could pull the money back from the wrong network. It cannot, and that helpless minute is the worst part.

Here is the one thing I kept from mine: never send the real amount first. Send a tiny test, wait for it to land, then send the rest. Boring, yes. It would have saved us both a night.

Tonight there is nothing to fix, so stop refreshing. Eat, shower, tell me the amount out loud if you want. We will look at what is left tomorrow, together, with clear heads.

The money taught an expensive lesson. It does not get to teach you who you are.

- Me
```


### 3. The Approve Button (Lu Xun lens: see who profits from urgency) - 632 chars / 632 bytes

```text
Hey,

That pop-up looked official, the timer said two minutes, and you clicked approve before your tea went cold. I know the shame that follows, because the screen made it feel like your fault for being slow.

Look closer: someone built that hurry. Urgency is how strangers get your hands to move faster than your judgment.

So keep one rule from this: anything that cannot wait ten minutes does not get your wallet. Close the tab, message me, and we will read it together in daylight.

You were not careless with your life. You were rushed by people who practice rushing. That is survivable, and next time the pause is yours.

- Me
```


### 4. Rent Money (Zhang Xuefeng: ordinary family, no safety net) - 629 chars / 629 bytes

```text
Hey,

I am not going to pretend the loss is small. That was rent money, and pretending would insult you. Sit with me a second: the bill is real, and so is the fact that you told me instead of hiding it.

My first mistake taught me one line I still use: money with a due date never goes into a market with no due date. Rent, food, and loan payments stay boring and separate, always.

Tonight, let us list what is due and when, and call who we need to call. No new trade to win it back. That door only looks like an exit.

You made one bad allocation. You are still the person who shows up and pays his debts. We start there.

- Me
```


### 5. Panic Sell at Dawn (Feynman: do not fool yourself) - 654 chars / 654 bytes

```text
Hey,

You bought with a plan, then woke at 5 a.m. to red numbers and sold before you were fully awake. Now the price is back up and you feel fooled twice. I know that exact nausea.

I once sold in a stairwell at work, then watched the chart from the bathroom like it owed me an apology.

The lesson I kept: decide your exit while you are calm, in writing, before you buy. A tired brain at dawn is not a strategy, it is just fear with a thumb.

Close the app today. Write what you meant to do and what fear did instead. Next time, the written version gets the vote.

You are learning in public, at least to me. That takes more nerve than pretending.

- Me
```


### 6. The Screenshot (plain-spoken security) - 635 chars / 635 bytes

```text
Hey,

I know you keep replaying it: you only took a screenshot of your recovery words so you would not lose them, and somehow that was the losing. Please stop calling yourself stupid in my head. I can hear it.

I kept mine in a notes app for a month, proud of how organized I was.

The one rule that came out of it: those words live on paper, offline, where no app can sync them. Nothing clever, nothing digital.

Tonight, move what is left to a fresh wallet, slowly, and I will stay on the phone while you write the new words down. Then we eat.

A lock can fail without the person behind it being worthless. We replace the lock.

- Me
```


### 7. Copying the Loud Guy (Trump lens inverted: audience is not evidence) - 660 chars / 660 bytes

```text
Hey,

He had the car, the watch, the screenshots, and a voice that never doubted. You copied his coin and it fell before lunch. Of course you feel played. The performance was built to be copied.

I followed a loud account once and learned this: confidence is a costume, not a track record. Anyone can rent certainty for a video.

So here is your one rule: if you cannot explain in two plain sentences why you own something, you do not own it yet. Wait until you can, even if the chat moves on without you.

You are not late. You are just no longer available to be someone else's exit.

Come by tonight. I will bring the cheap coffee he would never drink.

- Me
```


### 8. Leverage (Lu Xun: the iron room of liquidation) - 623 chars / 623 bytes

```text
Hey,

That liquidation email is brutal because it arrives so calmly. One minute you had a position, the next a machine had decided for you, and there was nothing left to argue with.

I have read that email at a bus stop, pretending to check the weather.

What it taught me: borrowed size turns a wrong guess into a final answer. Without leverage, a bad week is a bad week. With it, a bad hour can end the story.

No revenge trade tonight. Write the loss down, close the app, and let tomorrow be boring. Boring is how you stay in the game.

You survived the worst version of the lesson. That counts for something real.

- Me
```


### 9. The Second Trade (revenge trade) - 661 chars / 661 bytes

```text
Hey,

The first loss hurt. I know the second one, the quick trade to win it back before anyone noticed, is the one sitting on your chest tonight. That was my first real mistake too, and I hid it for a week.

Here is the rule I wish someone had taped to my phone: never make a second decision while the first one is still shaking you. Shame is a terrible trader. It only wants the story to end differently, fast.

So tonight, no fixing. Send me the screenshot you do not want anyone to see. I will not flinch. Then we make tea and let the loss be one loss.

You are not the worst trade you ever made. You are the friend who finally told the truth about it.

- Me
```


### 10. Grandma's Envelope (warmth-first, small money, big feeling) - 621 chars / 621 bytes

```text
Hey,

It was only forty dollars, and somehow that makes it worse, because you keep saying you should not care. You care because it was your first try and it went wrong in front of yourself.

My first forty went into a coin with a dog on it. I checked it during my cousin's wedding.

What I kept is simple: first money is tuition only if you write the lesson down. Otherwise it is just a bruise you keep pressing.

So write one sentence about what you will do differently, then put the phone away and come eat. I am making soup.

Forty dollars bought you a story we will laugh about. It did not buy a verdict on you.

- Me
```


## Ranking rationale

1. FINAL hybrid of #1 + #9 - unambiguously a first mistake (1:12 a.m. FOMO buy, criterion 1), one earned lesson (no second decision while shaking, criterion 2), survivable + capable close (3), barefoot-in-kitchen confession, plain spoken (4), clear turn at "Shame is a terrible trader" and hold-on ending "slower with the button" (5).
2. #9 The Second Trade - strongest single line, but the mistake is arguably the second trade, slight criterion-1 drift.
3. #1 The 1:12 a.m. Buy - most relatable scene; sleep-size lesson is good but more common in a 3,800-entry field.
4. #2 Wrong Network - most useful concrete tip (test send), slightly more instructional than emotional.
5. #4 Rent Money - highest stakes, risks feeling heavy; lesson strong.
6. #10 Grandma's Envelope / $40 - warm and specific, lesson softer.
7. #5 Panic Sell, #3 Approve Button, #6 Screenshot, #8 Leverage, #7 Loud Guy - all valid, each narrower or more lecture-adjacent than the top three.

## Revisions of the top pick

Revision A (candidate #9 tightened, scene added):


### Top pick v1 (candidate 9, first revision: add concrete scene + action) - 664 chars / 664 bytes

```text
Hey,

The first loss hurt. I know the second one, the quick trade at midnight to win it back before anyone noticed, is the one sitting on your chest. I made that trade in my kitchen, barefoot, then hid it for a week.

Here is the rule I wish someone had taped to my phone: never make a second decision while the first one is still shaking you. Shame is a terrible trader. It only wants the story to end differently, fast.

So tonight, no fixing. Send me the screenshot you do not want anyone to see. I will not flinch. Then we make tea and let one loss stay one loss.

You are not the worst trade you ever made. You are my friend, telling the truth about it.

- Me
```


### Top pick v2 (second revision: tighten, warmer close) - 631 chars / 631 bytes

```text
Hey,

The first loss hurt. I know the second one, that quick midnight trade to win it back before anyone noticed, is sitting on your chest. I made mine barefoot in the kitchen, then hid it for a week.

Here is the rule I wish someone had taped to my phone: never make a second decision while the first is still shaking you. Shame is a terrible trader. It only wants the story to end differently, and fast.

So tonight, no fixing. Send me the screenshot you do not want anyone to see. I will not flinch. We will make tea and let one loss stay one loss.

You are not your worst trade. You are my friend, and you told the truth.

- Me
```


Revision B (hybrid #1 scene + #9 lesson, first cut): 855 chars - over the 700 gate, cut.
Revision C (tightened): 806 chars, then 739 chars, then 701 chars - each cut removed explanation, kept scene/lesson/tea/button close.
Revision D (final): 697 chars. Note: if builder writes a trailing newline, 698 chars, still inside gate; exact text below has no trailing newline.

## FINAL TOP PICK - 697 chars / 697 bytes, pure ASCII

```text
Hey,

I know that sick, quiet feeling. At 1:12 a.m., chart all green and group chat shouting, you bought so you would not be left behind. By breakfast you were refreshing the price, hoping it would apologize, thumb over another trade to fix it.

I made that second trade barefoot in my kitchen and hid it a week. Shame is a terrible trader: it only wants the story to end differently, fast.

Here is my rule: never make a second decision while the first is still shaking you.

Tonight, close the app. Send me the screenshot you do not want seen; I will not flinch. We will make tea and let one loss stay one loss.

You are not foolish or behind. We are still us, just slower with the button.

- Me
```
