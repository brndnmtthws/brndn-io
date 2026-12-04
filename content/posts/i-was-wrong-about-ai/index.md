---
title: "I Was Wrong About AI"
date: 2026-12-03
draft: false
tags:
  - AI
  - software development
  - software engineers
  - technology
---

Hello friends, readers, colleagues, lovers, whoever's out there reading. I'm dictating this while I make myself some lunch. I asked a clanker to help me turn the recording into a blog post.

I used to get annoyed when people called these things artificial intelligence. In [AI Animal Spirits]({{< ref "/posts/ai-animal-spirits" >}}) I described large language models as “lossy compression algorithms, with emphasis on the ‘lossy.’” I figured they were going to be very good at filling up the internet with garbage. Well, I think I got that part right. What I got wrong was how soon one of these things would be better than me at writing code. I didn't think we'd get here so fast.

In [Software Developers Aren't Special]({{< ref "/posts/software-developers-arent-special#the-ego-blind-spot" >}}) I wrote about engineers explaining economics to economists. I've spent over twenty years working on software. I understand machine learning well enough to follow how these things work, but AI isn't my specialty. At the time I wrote that post on AI, I was just starting to dip my toe into the water. I used the tools, didn't particularly like them, didn't really trust them. I did apparently feel qualified to write a whole blog post about them.

Mind you, I suspect a fair number of the AI “thought leaders” are making it up as they go, just like me. Who isn't?

## Doing computers

Credit where credit is due: [Boris Cherny and the people at Anthropic](https://www.anthropic.com/webinars/claude-code-live) put out [Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet) as a research preview in February 2025. What I liked about it was that it could run a command and read the error message without me having to paste the damn thing back into the chat.

A few weeks earlier, Andrej Karpathy had [coined the term “vibe coding”](https://x.com/karpathy/status/1886192184808149383). If you were doing it on the ChatGPT website, you had to copy the vibe-coded slop into your text editor, run it in the terminal, then paste the error back into ChatGPT for another helping.

What I find funny about Claude Code is how stupidly obvious the idea seems in hindsight. If all I'm doing is carrying messages between the LLM and my shell, why am I involved? Let the thing use the shell. The clever bit was noticing that the middleman was me.

Claude Code and Codex are what people have taken to calling *harnesses*. The LLM still predicts the next token (a word, part of a word, whatever). Sometimes what it spits out amounts to “run this shell command.” The harness runs it and hands back the output, and the model gets another go. I spent a fair chunk of my life doing exactly that, only somewhat more slowly.

These days I hand the clanker the bug. By the time I've figured out where to start looking, there's a pretty good chance it's found the problem. That's a lot of what I do for a living, this fairly unglamorous business of “doing computers,” and here I am letting the thing have my terminal. So yeah, I think I'm all the way in now.

Does that mean we don't need software engineers? I may regret these words, but I don't think we're anywhere close. When you're the one typing out the code, you have plenty of time to realize what a terrible idea it is. The clanker will happily do the whole thing before you've had that thought. You still need some judgment and taste, maybe more now than you did before.

I've [written before about the difference one good engineer can make]({{< ref "/posts/the-10x-engineer-is-a-myth-its-more-like-100x" >}}). On some jobs I'd put the multiplier from these tools at 100x. That's my impression from using them, not a number I got out of a spreadsheet. The trouble is it works in both directions. If you don't quite understand the problem yourself, you can now make a hell of a mess in the time it used to take you to make a small one.

I'm still surprised how many software people seem to be where I was a while ago, halfway in the water. If you're running a software company, I think this is pretty much adapt or die. While you're debating whether to use these tools, the companies you compete with are figuring out how to use them well. If they get the hang of it before you do, they'll probably ship a lot faster than you.

Of course, if you ship a fix in ten minutes and the customer still has the bug, who cares how fast you shipped it? What I want from the clanker is a test that does whatever the customer did to break the thing. Let me see the test fail on the old code and pass with the fix. Then if I'm reviewing the change, I can spend my time on the part that takes some judgment: is that actually what the customer wanted to happen?

I'm a little surprised to hear myself say this, but I think most human code reviews are a waste of time now. For finding ordinary bugs I'd take the model over somebody going through a diff line by line. I'll happily talk through whether we should change how the thing works. A lot of the arguing I've seen on pull requests is more along the lines of “I would have written it differently.” If the only thing the customer gets out of another round of edits is a longer wait for the fix, maybe my feelings about the implementation can wait too.

I'd rather hire good engineers and get out of their way. I guess that was always true.

## Why do I still have to look at ads?

I still have to leave Amazon to figure out what to buy on Amazon. Half the listings look like the same product, I don't trust the reviews, and by the time I've read enough elsewhere to feel okay buying the thing, I've done most of the work I wanted the website to do for me.

Skipping a Subscribe & Save delivery is easy enough. Amazon shows me what's coming in the next box and I can skip it. Say I get laundry detergent every six months, though, and I still have enough to get me through this month. I want the detergent next month, not six months from now. The rest of the box is fine. To change the date on that one item I have to find the damn thing in my subscriptions and click through several screens.

Amazon has my order history. It could make a decent guess at when I'll need a refill, and I'd rather correct the occasional bad guess than keep fiddling with a six-month schedule that doesn't fit how often I do laundry. I doubt anybody at Amazon sat down and said “let's make this bad.” But if enough people give up on changing the date and let the detergent ship, I can imagine the sales numbers making a pretty good case for leaving the website alone.

In 2025 [Amazon said it had repeatedly asked Perplexity](https://www.aboutamazon.com/news/company-news/amazon-perplexity-comet-statement) to take Amazon out of its Comet shopping experience. The complaint was that Comet made shopping and customer service worse. Maybe it did. But the agent I'd like to have is one that ignores the ads and tells me if I'm about to waste my money. I'd also like it to deal with the Subscribe & Save bullshit. I want to be able to say “yeah, send me those things in the next box, but hold the detergent until next month” and let the clanker sort out the dates. I don't want to spend any more brainpower than that on when I'm going to run out of laundry detergent. I can see why Amazon and I might disagree about what makes for a good shopping experience.

Same deal with Chase. On the bank's [October earnings call](https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/quarterly-earnings/2026/3rd-quarter/3q26-earnings-transcript.pdf#page=4), Jamie Dimon said, “we're not going to allow just any outside agents to come in inside [sic] the company, because it's just too risky for clients and for JPMorgan.” Fair enough. I don't particularly want a rogue agent in my bank account either. But what about one I picked? [Chase's rule](https://www.chase.com/content/dam/legal-agreements/library/en/dsa_la/versions/dsa_la.pdf#page=1) is that I can't give it my login. It can get my account data with my permission, but only through an API Chase approves.

I just want to pay a bill. Chase has a credit card it would like me to look at. I'd quite like the clanker to do the math on the fees and rewards and come back to me if it's actually a good deal. Otherwise, why do I need to see it at all?

So when do the benefits trickle down, or bubble up, or whichever way they're supposed to go? Generating marketing slop has gotten pretty cheap. That particular benefit seems to have made its way onto the internet without much trouble.

I don't especially worry that the robots are going to rise up and enslave us. I do worry about who owns the robots. If the people at OpenAI and Anthropic are building a Machine God, they're also the ones who get to tell it which questions to answer and what it'll let me do. I'd say that makes them the gods in this arrangement. That's a lot of faith to put in a handful of people, whether you signed up for the religion or not.

For now, if I don't like the answer, I can use somebody else's model. I'd like to keep that option. [OpenAI](https://openai.com/index/frontier-safety-blueprint/) and [Anthropic](https://www.anthropic.com/policy-on-the-ai-exponential) have both asked Washington to regulate the most capable models. I can see the case for that. I can also see how the labs that got there first could pull up the ladder: a rule they can afford to comply with might be the thing that keeps the next lab from competing with them.

All of that assumes the labs still want to rent me their best model. If I had a magic trading algorithm that could make me as much money as I wanted, I wouldn't bother selling the algorithm. I'd trade with it. I wonder the same thing about OpenAI or Anthropic if either of them actually builds a superintelligence. Why rent it out to the rest of us when they could keep it to themselves and use it to take over the world, or whatever else they had in mind?

I can imagine a future where the stock market goes up, GDP goes up, and my personal wealth goes absolutely nowhere. Same goes for my mental health. I do keep getting more spam texts, though.

When people talk about “abundance,” I picture Picard ordering tea on the *Enterprise*. The idea isn't that Picard is infinitely wealthy. It's that nobody needs money for tea. Anybody on the ship can walk up to a [replicator](https://www.startrek.com/news/post-scarcity-earthlings-culinary-traditions) and get the same cup of Earl Grey as the captain.

I'm less sure how we get there from a society where so much of the point of having money is that you get to do things other people can't. Even on the *Enterprise*, everybody can have the tea, but only one person gets to be captain. Whether that's good or bad is another question. I just don't see why making things cheap would, on its own, make us any less interested in who gets to sit in the chair.

What *Star Trek* got remarkably close to, decades before LLMs, was the ship's computer. You could ask it a question out loud, have it look something up or do the math, and carry on talking to it. I can pretty much do that now. What I don't have is the replicator. I can talk to a computer while I make lunch, as you've probably gathered, but I'm still the one making lunch.

Waymo is one place where the computer can do more than talk. The car drives itself on real streets, but Waymo [maps an area in detail](https://waymo.com/waymo-driver) before it starts giving rides. It still takes lidar, cameras, and a computer in the car to deal with whatever's in the road today. Digital rails, sort of. You can't drop the car off in an arbitrary town and ask it to find the diner. Even with that limitation, though, if you're holding out for evidence that AI is here, what are you waiting for? Cars drive themselves. Computers write code. I don't know exactly what kind of intelligence that is, but I'm willing to call it intelligence.

## How long does this keep up?

Here's a programming test I like: give the clanker a command-line tool it can run but no source code, then ask it to write a replacement. That's [MirrorCode](https://epoch.ai/benchmarks/mirrorcode). If the replacement gets even one test wrong, including the ones the model never got to see, it doesn't count as a pass. With up to a week per attempt, [Claude Opus 5.5 got a clean pass about 77% of the time](https://metr.org/blog/2026-11-20-q4-2026-capability-update/#3a1-models-often-match-or-outperform-skilled-humans-on-coding-problems-and-metric-optimization-with-strong-feedback-signals) on the medium and large programs. METR reckons those are weeks to months of work for a human expert.

I'd rather put a clock on both sides. METR has a [smaller debugging job](https://github.com/METR/public-tasks/tree/main/debug_small_libs) that lets you do that: here's a Python database library, the tests are failing, fix the code without touching the tests. In [METR's run logs](https://github.com/METR/eval-analysis-public/blob/52cb829c7a2efb2d659285c4b1768d191d97f8d2/reports/time-horizon-1-1/data/raw/runs.jsonl), 23 of 29 human attempts at the `orm_allbugs` task passed. The median time among those 23 was **97 minutes**. Claude Opus 4.6 passed six out of six, with a median of **11 minutes**. Same bugs, same tests. That's the sort of job I mean when I say I hand the clanker a bug now.

In my own work there are bugs I'd have been impressed to see the model even find a year ago. Now I expect it to fix them. From here it looks a little exponential, but for all I know we're about to level off.

Read the two charts below like this: the solid line is how things look to me up to today, and the dashed lines are two guesses about what comes next. I made up the numbers.

{{< growth-scenarios >}}

Maybe the next few years make the last couple look slow and we end up with superintelligence or whatever. Or maybe five years from now most of the benefit I get from these things is what I'm getting now. Either way I'd be sitting here today saying “holy shit, it figured that out already?”

In [*Machines of Loving Grace*](https://darioamodei.com/essay/machines-of-loving-grace), Dario Amodei writes that we might get fifty to a hundred years' worth of progress in biology and medicine in five to ten years. His clock starts *after* we have what he calls powerful AI. He thinks we could eliminate most cancers in that time. A year ago I'd have said hard no. Now I'd like to know what happens between the computer coming up with a promising molecule and somebody actually getting better.

You still have to [run the trials and get the approvals](https://www.fda.gov/patients/learn-about-drug-and-device-approvals/drug-development-process). Amodei's point is that you could run a lot of experiments at once. Sure, but if you need to find out how somebody's doing a year after they take a drug, you've still got to wait the year.

I'd love it if he was right. I'd also be pretty happy if a clanker figured out some chemistry trick for the climate crisis. Even on *Star Trek*, with all that lovely healthcare, people still die. I'd settle for the healthcare. As for superintelligence, I don't think we're there, but it feels plausible to me now in a way it didn't before.

So who am I to say? I guess I'm cautiously optimistic. Or maybe I'm just another overconfident software engineer who thinks being good at telling computers what to do makes me good at predicting the future.
