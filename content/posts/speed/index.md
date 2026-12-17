---
title: "Speed"
date: 2026-12-17
draft: false
tags:
  - startups
  - software development
  - product development
  - AI
  - cybersecurity
  - competition
---

How fast you can move, iterate, fix bugs and deploy changes is the single most important factor in your success, at least as far as execution goes.

But before we get into that, let's talk about ye good ole days.

One of the things I miss about New York City is being able to walk out of a building, stick my hand in the air and get into a cab. I still live in New York City and I'm perfectly capable of sticking my hand in the air. What I miss is the sea of yellow you used to see when you looked down the street.

If I'm going somewhere less than 2 subway stops away, I'll usually walk. Sometimes I'll walk farther than that. I use Citi Bike quite a bit too, although rarely when it's cold, raining or snowing. Otherwise I usually take the subway.

On the odd occasion I want a taxi, I'll try to get a yellow cab. Failing that, I take out my phone and ask a company in San Francisco to let some guy driving around Manhattan know that I'm standing on the corner and I'd like a ride.

I thought we had a pretty good user interface for this.

The basic idea behind Uber is stupidly simple. You've got people who want rides and people willing to drive them around for money. I suspect quite a few of you reading this could build some semblance of the app in a weekend, especially now that you can get a clanker to do most of the work for you. How long would it take you to get to the point where I could open your app just about anywhere in the country and somebody would come pick me up?

For that matter, how long would it take you to get permission to do this in New York City?

One way to save yourself a whole lot of time is to skip that last step. When the city of San Francisco and the state of California [told UberCab to cease and desist in 2010](https://techcrunch.com/2010/10/24/ubercab-ordered-to-cease-and-desist/), the folks at UberCab ceased calling themselves UberCab and kept right on giving people rides.

I think Uber owes a good part of its success to how quickly they got into so many markets and got people accustomed to using the service. It's a hell of a lot easier to convince your constituents that some company they've never heard of shouldn't be allowed to operate a taxi service than it is to explain to them why they can't get a ride home tonight. In techie parlance, that's called *sticky*.

## Mom and Pop

I suppose I shouldn't pick on Uber. In 2014 I was working at Airbnb and [driving for Lyft on evenings and weekends]({{< relref "how-to-talk-to-people" >}}). We did more or less the same thing at Airbnb.

I remember some rather top-secret discussions within the data science team about how to go about collecting, analyzing and presenting data in a fashion that would be, shall we say, most favourable to our lobbying efforts. I don't remember the specifics or even which markets we were talking about, but it was well understood internally that regulation posed an existential threat to the company.

I also remember some concern that third parties scraping our website might use the data to poke holes in whatever claims we were making about our impact on the local economy. We went to some trouble to make the site harder to scrape in the name of “safety and security.” I got the distinct impression it was Airbnb's safety and security we were most concerned about.

One of the [claims we liked to make](https://www.theverge.com/2014/7/14/5896785/hey-new-york-airbnb-wants-to-get-you-in-bed) was that the vast majority of our hosts were little mom-and-pop operations. The folks who weren't particularly enthusiastic about Airbnb would point out that there were people in New York City with dozens of apartments who were effectively running hotels.

According to the [New York State Attorney General's 2014 report](https://ag.ny.gov/sites/default/files/reports/AIRBNB_REPORT.pdf), 94% of the New York City hosts in the data they reviewed offered at most 2 units. The remaining 6% accounted for 37% of host revenue. One particularly industrious operation managed 272 listings and grossed $6.8 million.

If I rent out my apartment for the weekend and you rent out 272 apartments, how many hosts do we have?

2\.

Who gets to decide whether you should be allowed to run a hotel in New York City? Seems to me New Yorkers should probably get to decide that.

Of course, if you move fast enough, by the time they get around to deciding whether or not you should be allowed to open a hotel, you've already got guests checking in.

## That's what you asked for

Suppose we're going to compete with Uber and I tell you that when I request a ride I want you to send me the closest available car. Seems reasonable enough. You go off and build the thing and we head out to Fifth Avenue to try it out.

I stand on the corner in my Ray-Bans trying to look cool, staring at my phone and compulsively rechecking the same apps as the city moves around me. Most of the city is staring at its phone too.

There's a guy half a block south of us who accepts the ride and I get to watch him drive off down Fifth Avenue, away from me. There's another guy a block and a half north of us coming right at me. He drives right by. Now I'm standing there watching the little car on my phone go all the way around the block. I know this because, well, I'm staring at my phone instead of looking up at the 5 yellow cabs that just drove past with their roof lights on.

“Why didn't you send me *that* guy?”

“You told me to send you the closest one.”

You could've gone to the trouble of formally verifying your software and given me a mathematical proof that of all the available cars in New York City, you sent me the closest one. The specification was wrong. I wrote it and I was pretty happy with it right up until I watched the second guy drive by.

Software engineers like to complain about how the customer doesn't know what they want. Well, how am I supposed to know? I've never used the thing before. Up until a few minutes ago, it didn't exist.

I guess what I want is the car that can get to me the soonest. Although if you'd told me the first guy was sitting at a red light half a block away, I'd have been perfectly happy to walk over there and get in the car. It would've taken me less time than it took me to explain to you what was wrong with your software.

In a lot of cases I'd probably get there faster if I just walked or took the subway, but let's not go there.

You can fix a bug in your software and in the process get rid of my favourite feature. What constitutes [quality]({{< relref "do-a-bad-job" >}}) is a whole subject unto itself. If you'd like to spend some time thinking about it, I'd recommend reading *Zen and the Art of Motorcycle Maintenance*. Some people seem to really hate that book. I quite enjoyed it.

When people talk about the tradeoff between speed and quality, the assumption seems to be that if we spent another 3 months working on our app before we shipped it, we'd have a better product. Maybe we would. What do you suppose the guys who shipped theirs 3 months ago have been doing for the last 3 months?

Presumably they've had a few opportunities by now to stand out on Fifth Avenue and watch their software do stupid shit. If they're any good at what they do, they've fixed a bunch of it and discovered all sorts of other things that never would've occurred to either of us sitting in the office speculating about what people want.

If we sit on our app for another 3 months because we're worried about bugs or “safety” or whatever, that's 3 months we could've spent collecting data, getting feedback from our customers and finding out how well our metaphorical seatbelts work in the real world.

A friend I used to work with liked to say that “security is a wax ball.” Roll it around the office long enough and pretty soon everything sticks to it. You can justify just about anything in the name of safety and security, at which point it takes precedence over everything else. We do, after all, have to *Think of the Children*.

Meanwhile, the guys running circles around us found out 2 months ago that nobody could figure out how to buckle the seatbelts. They've since fixed that too.

That's the whole point of shipping a minimum viable product. The faster you can get it into people's hands, find out what you got wrong, change it and get it back into their hands, the more chances you get to [make something people want]({{< relref "making-something-people-want" >}}) before you run out of money.

Or maybe you're working on your little open source project in your spare time and I'm the only other person on the planet who uses it. If I send you a bug report and 10 minutes later you write back, “Hey, can you try this?” there's a good chance I still have the thing open on my computer. We could go back and forth a few times and have the whole thing sorted out in half an hour. Get back to me in 6 months and I might not even remember what I was trying to do. More than likely I'm using somebody else's software by then.

Here's a somewhat larger minimum viable product. In 1942 the US Army Corps of Engineers and a bunch of civilian contractors took [about 9 months](https://www.canada.ca/en/public-services-procurement/services/infrastructure-buildings/bridges-docks-dams/alaska-highway/about.html) to put in a road from Dawson Creek, British Columbia, to Delta Junction, Alaska. That's [about 2,400 km](https://legacy.csce.ca/en/historic-site/alaska-highway/).

The first version of the Alaska Highway was a pretty lousy road. You could, however, drive a truck down it. This came in particularly handy if you were trying to get building materials out to the guys [building the Alaska Highway](https://legacy.csce.ca/elf/apps/CONFERENCEVIEWER/conferences/2017/pdfs/GEN/FinalPaper_52.pdf#page=7).

## How fast can you dig a hole?

On second thought, let's take the subway.

New York City broke ground on the first IRT subway line in March of 1900. A little over 4½ years later you could get on a train at City Hall and ride it all the way up to 145th Street. [9.1 miles and 28 stations](https://www.nytransitmuseum.org/subway-day/).

They built most of it using a technique called [cut and cover](https://www.asme.org/topics-resources/content/how-engineers-built-new-yorks-first-subway-the-interborough-rapid-transit-system). You dig up the street, build the subway and put the street back.

One of the advantages of doing it this way, aside from being able to piss off everybody in Manhattan at the same time, is that the guy digging up Broadway at 120th Street doesn't have to wait for the guy at City Hall to get there. By June of 1900 they were already [digging in 3 places uptown](https://www.nycsubway.org/wiki/Progress_of_the_Rapid_Transit_Subway_(News_Items)_(1900)) while the guys downtown were still moving the sewers out of the way.

You do have to figure out what to do with all the dirt.

I was going to use the Panama Canal as an example of how fast you can dig a hole. Then I looked up [how long it took](https://www.pbs.org/wgbh/americanexperience/features/panama-canal-creating-canal/). The French were already digging in the 1880s. The Americans took over in 1904 and the canal opened in 1914.

What I like about this story is that one of the first things John Stevens did when he took over as chief engineer in 1905 was to tell everybody digging the Culebra Cut to stop. The steam shovels could dig up dirt faster than the railroad could haul it away, so he went to work on the railroad.

One of the nifty things they did was to put steel plates over the gaps between the flatcars and use a winch to pull a 3-ton plough from one end of the train to the other, pushing all the dirt off the side. They could [unload a 20-car train in 10 minutes](https://pancanal.com/en/culebra-cut/).

If I can get Claude to open 100 pull requests a day and you can review 3 of them, every day you go home another 97 pull requests behind.

If I can get another Claude to review all 100, now I've got myself a pretty nice steam shovel *and* a railroad that can keep up with it.

## How fast can you build a building?

It turns out a railroad comes in pretty handy if you're putting up an office building on Fifth Avenue too.

I was under the impression that it took less than a year to build the Empire State Building. I was off by a little bit. They [started construction on March 17, 1930, and opened it on May 1, 1931](https://www.esbnyc.com/about/history). A year and 45 days to build what I'd argue is still one of the most beautiful buildings in New York City.

The steel framework went up at a rate of 4½ storeys a week. They built a miniature railroad on each floor so they could wheel the bricks and whatnot over to where they were going to use them. As the building went up they even put restaurants on various floors to save a few thousand people a round trip to the street every day for lunch.[^lunch]

If I asked you how to go about building the tallest building in the world as fast as humanly possible, how far down your list of engineering problems would you have gotten before it occurred to you to do something about lunch?

## How fast can you turn right?

Now suppose you're a junior officer in the infantry and I send you off with a bunch of tanks to take a hill. You get there and discover the guys on the hill have gone to considerable trouble to keep you from driving up it. You look off to your right and there's nobody there.

How long does it take you to get permission to go around the hill?

One of the things I found particularly interesting about the German [*Blitzkrieg*](https://www.iwm.org.uk/history/second-world-war/battle-of-france/blitzkrieg-explained) in World War II was that a junior officer could make that decision himself. According to John Delaney at Imperial War Museums, some of these decisions took the Germans minutes and the French days.

If it takes me until Wednesday to figure out what to do about what you did on Monday, I sure hope you took Tuesday off.

On May 10, 1940, the Germans invaded Belgium, the Netherlands and Luxembourg. The British and French [sent troops into Belgium to meet them](https://www.nam.ac.uk/explore/defeat-west). Meanwhile, farther south, German tanks came through the Ardennes, broke through the French lines at Sedan and headed for the English Channel. [10 days after the invasion started](https://text-message.blogs.archives.gov/2017/07/27/the-dunkirk-story-may-june-1940-and-a-french-perspective/) they were there.

So here you are in Belgium trying to keep the Germans out of France and the Germans are in France cutting off your retreat.

Here's another engineering problem for you. How do you get a tank to cover more ground in a day without making the tank go any faster?

You give the guy driving it speed.

The Germans quite literally did this. They gave their soldiers [methamphetamine](https://pmc.ncbi.nlm.nih.gov/articles/PMC2413312/), sold under the brand name [Pervitin](https://www.deutschlandmuseum.de/en/collection/stimulant-pervitin/). There are [accounts of German soldiers driving through northern France for days without sleep](https://wmm.pic-mediaserver.de/index.php?a=202111_wmm2021011_S404_Hartmann_Langfassung&f=artikel).

I have no idea how much sooner that got them to the English Channel. But suppose you and I are headed for the same bridge and I stop for the night and you keep going. Last night all I had to do was drive across a bridge. This morning I've got to get you and your goddamn tank off it.

In 1940 the British press made quite a fuss about the [“drugged” and “doped” German soldiers](https://daily.jstor.org/the-raf-on-speed-high-flying-or-flying-high/). In November of 1942 the Royal Air Force approved Benzedrine for its own aircrews. Benzedrine was the brand name for [amphetamine](https://doi.org/10.1162/jinh_a_00212), which the Americans were handing out too.

So the British and Americans were on speed and the Germans were on *Speed++*.[^speed]

I was under the impression that methamphetamine was considerably more potent than amphetamine. I suspect that's partly because when I hear “meth” I picture Jesse from *Breaking Bad* smoking it. The Germans were taking pills.

In pill form, methamphetamine and dextroamphetamine have [pretty similar stimulant effects at comparable doses](https://pmc.ncbi.nlm.nih.gov/articles/PMC2682254/). Part of what makes smoking crystal meth such a rush is, funnily enough, [how fast it gets to your brain](https://pmc.ncbi.nlm.nih.gov/articles/PMC2413312/).

Dextroamphetamine is one of the [“go pills”](https://www.congress.gov/crs_external_products/IF/PDF/IF11881/IF11881.5.pdf#page=2) US Air Force flight surgeons can still prescribe to pilots on certain missions. I thought they'd switched from amphetamines to modafinil to keep pilots awake on long flights. Turns out they just added modafinil to the menu.

As an aside, I do think much of the moral panic over stimulants is pretty silly. If I tell you I used to take amphetamines to help me concentrate, I suspect I sound considerably more interesting than if I tell you my doctor prescribed me Adderall for ADHD.

I'm talking about the exact same pills. Adderall is [a mixture of amphetamine salts](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f22635fe-821d-4cde-aa12-419f8b53db81). There's no methamphetamine in it.

Adderall had some side effects, but it worked pretty damn well. I don't take it anymore, mostly because the [DEA's prescription rules](https://www.law.cornell.edu/cfr/text/21/1306.12) make getting the stuff such a pain in the ass that I can't be bothered.

I suppose getting me off amphetamines counts as a win under the DEA's moral panic mandate. The downside is that some days I find it much harder to get shit done.

There are plenty of legitimate uses for stimulants. “Drugs are bad” is a pretty small-brained take, although if you're looking to dunk on the Nazis, criticizing them for taking meth is low-hanging fruit (*slow clap*).

Anyway, how fast does a tank go when the guy driving it is wide awake and the tank's out of gas?

When the Germans invaded the Soviet Union in June of 1941, some of the guys [playing catch-up](https://encyclopedia.ushmm.org/content/en/article/the-soviet-union-and-the-eastern-front) were the ones trying to get fuel and ammunition to their own tanks. Remember the railroad? The rails were [farther apart in the Soviet Union](https://www.iwm.org.uk/history/second-world-war/eastern-front/operation-barbarossa-and-germanys-failure-in-the-soviet-union). The Germans had to move them closer together to run their own trains on the tracks.

The Red Army had already [put the Germans behind schedule by August](https://encyclopedia.ushmm.org/content/en/article/invasion-of-the-soviet-union-june-1941). Then the roads turned to mud. By the time the Germans got to the outskirts of Moscow they were exhausted and freezing. In the meantime the Soviets had [brought in reinforcements and dug in](https://www.iwm.org.uk/history/second-world-war/eastern-front/operation-barbarossa-explained). In December they counterattacked.

We had a bit of a problem getting supplies to the guys fighting in Europe too. There was an ocean in the way.

What impresses me is how fast the US figured out how to build ships. The [US Navy went from 790 active ships in 1941 to 6,768 in 1945](https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/manning-the-us-navy.html). Then there were all the cargo ships we needed to haul stuff across the Atlantic. Early in the war the Germans were [sinking ships about as fast as we could build them](https://www.nps.gov/articles/liberty-ships-and-victory-ships-america-s-lifeline-in-war-teaching-with-historic-places.htm).

It initially took about 230 days to build a cargo ship of the type known as a Liberty ship. At Henry Kaiser's shipyards in Richmond, California, they set up a separate plant where they could build whole sections of a ship simultaneously and then weld them together at the shipyard. By the middle of 1943 we'd gotten the construction time down to 39 days and at one point we were launching 3 Liberty ships a day.[^ships]

It's kind of funny that one of the best examples I could come up with of the importance of speed is a ship that went about 13 miles an hour.

Then there's the question of how fast you can fix a ship.

In May of 1942 the aircraft carrier USS *Yorktown* limped into Pearl Harbor after the Battle of the Coral Sea. The guys at the shipyard figured it'd take them 3 months to fix it. [Admiral Nimitz gave them 3 days](https://www.dvidshub.net/news/372969/no-ka-oi-legacy-midway).

By May 30 they'd patched it up enough to get it back out to sea. I particularly enjoyed [this bit from Lewis Walters](https://www.dvidshub.net/news/410441/legacy-lineage), one of the electricians at the shipyard:

> We were still working on the ship as it left Oahu. We stayed on the Yorktown until Kauai, as we were throwing staging off the side of the ship. We later jumped onto tugboats that were following Yorktown to get us back home.

On the morning of June 4, dive bombers from the *Yorktown* and the *Enterprise* [put 3 Japanese aircraft carriers out of action in about 5 minutes](https://www.nps.gov/articles/the-battle-of-midway-turning-the-tide-in-the-pacific-teaching-with-historic-places.htm).

Had the guys at the shipyard managed to get 3 months' worth of repairs done in 2 weeks, I'd probably still be telling you about it.

The *Yorktown* would've missed the Battle of Midway.

## Wanna cyber?

What got me thinking about speed in the first place was the latest panic over AI, which seems to be mostly about “cyber.” I don't know when *cyber* came to mean scary shit that happens in computers. When I was younger it was short for cybersex, as in, “Wanna cyber?” I suppose with AI girlfriends we'll get to have both kinds of cyber going on simultaneously.

Apparently we're all going to get cybered whether we want to or not.

On December 15, the CEO of Allstate [posted a letter to customers](https://www.allstate.com/serviceupdate) saying the company had been “attacked almost continuously by artificial intelligence tools” for the last several weeks. Allstate took some of its own systems offline, reversed late fees and reinstated policies that had expired. Here's the part of the letter that caught my attention:

> As a leading financial institution, we will also advocate for appropriate regulation of artificial intelligence.

I'd be curious to know what an insurance company considers appropriate regulation of artificial intelligence. For that matter, how did they determine it was AI trying to break into their computers? The wording in [Allstate's filing with the SEC](https://www.sec.gov/Archives/edgar/data/899051/000089905126000166/all-20261215.htm) is a little less definitive: “periods of suspicious activity in its technology environment, which the Company now believes were artificial intelligence-driven cyberattacks.”

Let's assume they're right. What's changed?

People have been trying to break into other people's computers for about as long as we've had computers hooked up to one another.

One of the guys I worked with at Newfield Wireless back around 2010 was Cliff Stoll. If I asked you to close your eyes and picture a mad scientist, you'd have a pretty good idea of what Cliff looked like, right down to the hair. He was incredibly animated and always seemed to be in a good mood. I remember him going around the office giving people his little glass Klein bottles.[^cliff] He was a fun dude to work with.

Cliff also wrote a book called [*The Cuckoo's Egg*](https://www.penguinrandomhouse.com/books/173930/cuckoos-egg-by-clifford-stoll/) about how he went looking for 75¢ and found the KGB.

In 1986 Cliff was trying to figure out why [2 accounting programs at Lawrence Berkeley Lab disagreed](https://csafellows.lbl.gov/movies-with-a-connection-to-lbnl) about how much to bill people for computer time. Turns out a [guy in West Germany](https://booknotes.c-span.org/Watch/10122-1) was using the lab's computers to break into US military computers and selling what he found to the KGB.

If you'd given that guy an LLM, I suspect he could've gotten quite a bit more done in the [10 months Cliff spent watching him](https://nsarchive.gwu.edu/sites/default/files/documents/5626281/Clifford-Stoll-Communications-of-the-ACM.pdf).

Of course, you could've given Cliff one too. Cliff's a very smart guy. My guess is that with the tools we have today, he would've pieced the whole thing together in 10 minutes instead of 10 months.

If I can [hand a bug to a clanker]({{< relref "i-was-wrong-about-ai" >}}) and have it fixed in less time than it would've taken me to figure out where to start looking, presumably somebody else can use the same tool to find bugs in my software before I do. The shitty part of this arrangement for me is that if there are 10 different ways to get at my customers' data, you only have to find one of them. I have to find all 10.

As far as I can tell, the only thing LLMs have changed here is how fast each of us can do it.

Remember the wax ball? AI's the boogeyman du jour. I can already hear the argument for restricting my access to the very tool I'd like to use to fix my software. It's a matter of “safety and security.”

On March 5, 2021, I [released dryoc 0.1.0](https://docs.rs/crate/dryoc/0.1.0), the first pure-Rust implementation of libsodium. You could already use libsodium from Rust via the now-deprecated [sodiumoxide crate](https://github.com/sodiumoxide/sodiumoxide#readme), but that involved linking against a library written in C. If you're a Rust purist, that's a little impure. Whether or not that matters is another discussion.

[dryoc](https://github.com/brndnmtthws/dryoc) is short for *Don't Roll Your Own Crypto*, which I thought was a pretty good name for a cryptography library I'd written myself. It [started out as a straight port of libsodium](https://users.rust-lang.org/t/dryoc-general-purpose-cryptography-library-based-on-libsodium/58143) but has since grown [quite a few features of its own](https://github.com/brndnmtthws/dryoc/blob/v2.1.1/COMPATIBILITY.md#dryoc-extensions).

That first version was before ChatGPT, so I wrote it without any help from an LLM. In September, with quite a bit of help from the clankers, I shipped [post-quantum encryption](https://github.com/brndnmtthws/dryoc/releases/tag/v2.0.0). Earlier this month I [added 3 kinds of post-quantum digital signatures](https://github.com/brndnmtthws/dryoc/releases/tag/v2.1.0). There's no way I could've done all that anywhere near as fast on my own. I also managed to get the code itself to run pretty damn fast.[^dryoc]

*Performant*, as we computer people like to say. I was going to complain that *performant* isn't a word, although I suppose once enough people start using it, it is.

I still maintain dryoc. It's free and open source, and as of this writing it's been [downloaded close to 400,000 times](https://crates.io/crates/dryoc). You could be using software that uses dryoc and have no idea what a dryoc is.

Now, given [all the panic](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) about what'll happen when somebody builds a quantum computer capable of breaking the encryption we're using today, you'd think we'd be in a bit of a hurry to get this stuff into people's hands.

Suppose the government passes a law saying I can't use an LLM to work on anything as scary as cryptography. I can still write the code. I did it in 2021. But if your favourite messaging app uses dryoc and it takes me an extra 3 months to get post-quantum encryption working, the guy writing your app gets to wait 3 months for me. You get to wait for both of us.

In what sense have we made you safer?

Even if you think the panic over AI is warranted, I don't understand the inclination to pump the brakes here. How much luck do you suppose you're going to have convincing the people trying to break into your computers to slow down while you catch up? The cat has left its proverbial bag.

I'd like to get my hands on the best tools available and go to town on my own software. I have a few advantages over the guy trying to cyber me without my consent. For one thing, I have all the source code. I know how the thing works, where all the bodies are buried and which of the problems we were going to get around to fixing 3 years ago we still haven't fixed.

Which raises another question: what the hell have we been doing for the last 3 years?

## The magic security box

If I go to Las Vegas, take $1,000 out of the ATM, sit down at a poker table and lose all my money, I doubt very many of you are going to be interested in bailing me out. There's a more passive form of gambling where I can't be bothered to figure out how to use the password manager that came with my phone so I use the same password for everything and hope for the best.

You could make a pretty good argument that if I'm dumb enough to do that then whatever happens to me is my own damn fault. OK, suppose I'm religious about using 1Password and somebody at my insurance company inadvertently makes an S3 bucket full of my personal information available to everyone on the internet. How good a password would I have had to come up with to protect myself against that?

I have no idea what happened at Allstate. My point is that if you're running a company and you decide to skimp on engineers to save a few million dollars a year in salaries, you're also gambling. You get to keep the money you saved and a good part of what you're gambling with belongs to other people.

I was going to say this is the classic American capitalist pastime of privatizing the profits and socializing the losses, although I suppose it's a little funny to complain about an insurance company socializing losses. That's what I'm paying them to do.

What's peculiar to me is how reluctant some companies are to pay their own employees good money to fix their busted shit and how eager they are to pay somebody else's employees substantially more money for a magic security box. The salespeople have really nice brochures. Everybody involved in the purchase gets to pat themselves on the back for having done something about security and now you have a box you can check saying you have the box. The board has approved the raise you gave yourself.

I can understand why an insurance company might have very little interest in being in the software business. I'd still recommend keeping a few people around the office who understand how your computers work and paying them whatever it costs to keep them there. You might even consider giving them the authority to do something about it when they tell you there's a problem.

Maybe the people who sold you the box really are better at this than anybody you could hire yourself. That's a perfectly good reason to pay them. One problem with this strategy came up in [Maryland's announcement of a state of emergency](https://governor.maryland.gov/news/press-releases/governor-moore-declares-state-emergency-protect-marylanders-against-recent-ai-driven-cyber-inc) last week. Their unemployment insurance website was offline and they were having trouble getting enough outside help because of “vendor backlogs.”

All the other people who bought the box would also like to talk to the guy who knows how it works.

State of Maryland, if you're listening, I'll take a crack at it for a cool $100k, plus you cover my AWS, Claude and Codex bills. I figure it'll take me a couple of days.

How long does it take to become an approved vendor?

[Missouri declared a state of emergency too](https://governor.mo.gov/press-releases/archive/governor-kehoe-signs-executive-order-declaring-state-emergency-further). According to a state official, this allows them to [bypass their normal procurement process](https://www.krcu.org/news/2026-12-16/missouri-governor-declares-state-of-emergency-over-escalating-cyber-threats) so they can hire people and buy software faster.

I'm starting to come around to the idea of declaring a state of emergency. Can I do this at work?

I suppose I'd have to get a job first. I automated most of my last one and my employer decided they didn't need me anymore.

## Hertz for computers

A joke I like to make about Amazon Web Services is that it's Hertz for computers. You rent a computer from Amazon and for an additional fee they'll run PostgreSQL for you. PostgreSQL is free software you can download and run on the computer you're already renting from Amazon.

To be fair, what you're hoping to rent along with your free copy of PostgreSQL is the expertise of somebody who knows a lot more about running PostgreSQL than you do. How much of that person's time do you get when you need it? How long can you afford to sit around waiting for them?

OpenAI and Anthropic are in the model rental business. Arguably they have the best models money can buy, although for certain kinds of security work you also have to apply for permission to use them.[^cyber] I'd like to retain the option of going over to Hugging Face, downloading a copy of DeepSeek and running it on my own hardware. Or I could just rent the hardware from Amazon and run my abliterated DeepSeek there.

If I were in the model rental business, I'd be pretty enthusiastic about having the government regulate what kinds of models people are allowed to give away for free. I suspect I'd be considerably less enthusiastic about it if I were running a little software company trying to defend myself against somebody who already has a copy.

One of the problems with “the cloud” is that it's a euphemism for somebody else's computer and the guy who owns it can turn it off.

On December 9, HashiCorp, now part of IBM, [shut down HCP Terraform](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-15-2026/78844) after discovering somebody had gotten in who wasn't supposed to be there. Terraform is a pretty nifty piece of software you can use to manage, among other things, all the computers you're renting from Amazon. You can run it yourself or you can pay IBM to run it for you and keep track of what you've got running where.

So now your computers are running just fine over at Amazon but the thing you use to make changes to them is offline over at IBM. If one of the changes you'd like to make is to fix a security problem of your own, you're kind of hosed.

HashiCorp said they'd provide regular updates. A little over 2 days went by before the next update in their security bulletin, at which point they let everyone know the service was still suspended. It took about 5½ days to get it back up and running.

Meanwhile, on December 11, somebody [posted this on HashiCorp's forum](https://discuss.hashicorp.com/t/status-on-the-incident/78872/14):

> After 48 hours of no updates, we decided to abandon state and reconstruct in the S3 backend. With AI and HITL code reviews, it only took about 12 hours all-in to migrate our CI off of TF Cloud for 8 environments and 3000 resources total across AWS and Cloudflare. Never again, IBM!

So here's a group of people who, with the help of a clanker and some humans reviewing the code, figured out how to get along without IBM in a quarter of the time they'd spent waiting for IBM to tell them what was going on.

What I'd love to know is how long those same 12 hours of work would've taken them *before* IBM went offline. And how much they spent on tokens versus what they spent on their IBM support contract.

Suppose one of those engineers had come into work on December 8 and said, “Hey, if IBM goes offline we can't make changes to our own computers. I'd like to spend tomorrow fixing that.”

How long do you suppose it would've taken them to get permission?

[^lunch]: According to the [American Society of Civil Engineers](https://www.ascemetsection.org/committees/history-and-heritage/landmarks/empire-state-building), 3,400 was the peak workforce. They'd already started building the lower floors before they'd finished writing the specs for the upper floors.

[^speed]: The `++` adds a methyl group. According to Nicolas Rasmussen, the British and American militaries were particularly impressed with amphetamine's effects on morale, confidence and aggression. As for Hitler's own rather extensive [list of medications](https://pubmed.ncbi.nlm.nih.gov/15825245/), it included both injected amphetamines and topical cocaine.

[^ships]: The National Park Service has the [numbers on Liberty ships](https://www.nps.gov/articles/s-s-scotts-bluff-forgotten-contributor.htm) and a [history of the Richmond shipyards](https://www.nps.gov/rori/learn/historyculture/historic-richmond-shipyards.htm). The shipyards got so good at assembling the things that as a publicity stunt they put one in the water 4 days and 15½ hours after laying the keel.

[^cliff]: On the subject of speed, here's Cliff on the design of [his website](https://www.kleinbottle.com/): “My website looks old-fashioned because it loads faster this way and (mainly) I'm too lazy to rewrite it.”

[^dryoc]: In [one of my benchmarks](https://github.com/brndnmtthws/dryoc/blob/v2.1.1/BENCHMARKS.md#key-encapsulation-ml-kem-768-and-x-wing) on an Arm Neoverse V3, dryoc generated about 3 ML-KEM-768 key pairs in the time it took libsodium to generate 1.

[^cyber]: [OpenAI's Trusted Access for Cyber](https://openai.com/index/trusted-access-for-cyber/) and [Anthropic's Cyber Verification Program](https://www.anthropic.com/news/cyber-verification-program). You can do things like review your own code and patch bugs with the regular old models. When Anthropic announced the expanded program in October they said they'd try to get back to you in a few days for the first tier of access. For the second tier they figured a few weeks.
