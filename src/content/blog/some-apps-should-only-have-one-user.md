---
title: "Some Apps Should Only Have One User"
description: "Reverse engineering, coding agents and the personal app: how I build screens nobody else will ever use, the terms and tools worth knowing, and where AI engineering goes in 2027."
pubDate: 2026-12-30
tags: ["ai", "software", "self-hosting", "kindle"]
cover: "../../assets/blog/some-apps-should-only-have-one-user/cover.webp"
series: owning-it
summary: "Coding agents have made it reasonable to build software for a single person. The work is two old skills with new help: reverse engineering, to find out how a thing gets its data, and interface design, to show only what you need. The typing gets cheaper. Deciding what to build, what it may touch and how you check it does not."
draft: false
---

*Coding agents have made it reasonable to build software for a single person. Here is how it works, what the words mean, and where I think it goes in 2027.*

I use software every day that has exactly one user.

It has no sign-up page, no pricing and no roadmap. It will never be in an app store. If I stopped using it tomorrow, its entire audience would be gone, and nobody would write a post about it.

The best example is my Kindle. It is a 2013 Paperwhite that I [jailbroke, with a backup and some patience](/blog/i-just-broke-my-kindle-and-it-got-way-better/). It now opens on my calendar, my news and my own library, where the shop used to be.

![A row of four Kindle screens: Today, Recall, Markets and Homelab, drawn with dummy data](../../assets/blog/i-just-broke-my-kindle-and-it-got-way-better/screens.webp)

It was the first of several. There is a dashboard on an old iPad, and a home screen on a Fire TV. They look different and work much the same way: a small server at home gathers the data, an AI agent helps look after it, and the screen mostly just shows it. A private network lets each screen reach the server without putting anything on the open internet. [Tailscale](https://tailscale.com/) is a popular way to do that.

That used to mean three separate apps, each with its own tools to learn and its own way of breaking. As a rough estimate, weeks of evenings to build and more evenings whenever something changed. Now an agent can have a first version running in an evening, and help mend it when a website moves the data. The looking after has not gone away. It has become small enough to be worth it.

The loud version of this idea made the news in October, when [one developer used AI to rebuild seven Adobe apps](https://www.tomshardware.com/software/video-editing-graphic-design/solo-developer-rebuilds-adobe-creative-suite-in-rust-using-claude-releases-it-free-to-all-targets-100-percent-parity-in-one-month-despite-piracy-claims-and-safety-warnings) and gave them away. They are real, and [they are unfinished](https://digitaltrends.com/computing/artcraft-free-adobe-clones-have-promise-but-are-they-ready/). Mine is the quiet version.

No company would build these for me. The market is one person. What changed is that I no longer have to type most of the code myself.

## This idea is older than AI

In February 2020 the writer Robin Sloan made a messaging app for his family. It had four users. He called it [a home-cooked meal](https://www.robinsloan.com/notes/home-cooked-app/), and his point has aged well: people learn to cook for plenty of reasons that have nothing to do with becoming a chef, so why should code be any different?

The research lab Ink & Switch has a name for the wider goal. **Malleable software** is "a software ecosystem where anyone can adapt their tools to their needs with minimal friction". [Their essay](https://www.inkandswitch.com/essay/malleable-software/) is worth an evening, and it carries a warning. Bringing AI coding tools into today's software, they write, "is like bringing a talented sous chef to a food court". The chef is excellent. The kitchen is locked.

That is why this is really two jobs. One is getting into the kitchen. The other is cooking.

## Job one: find out how it works

**Reverse engineering** means working out how something works from the outside, without the plans. It sounds like something done in a dark room. Most of the time it is reading.

Here is why. Most modern apps are a screen talking to a server. The agreed way they talk is an **API**, short for application programming interface: ask this address for this thing, and get data back in this shape. The screen you dislike is only one way of showing that data.

![Four steps from left to right: watch the requests, find the one that matters, describe it, and have an agent write a small client](../../assets/blog/some-apps-should-only-have-one-user/screen-to-client.webp)

For a website, the method is this:

1. **Look for the front door.** Check whether there is an official API or an export button. If there is, stop here and use it. It will break less often.
2. **Watch.** Open your browser's developer tools, go to the Network tab, and use the site normally. Every request goes past in a list.
3. **Find the one that matters.** It is usually the one returning **JSON**, which is plain text laid out as names and values.
4. **Save it.** Browsers can export the session as a **HAR file**, a recording of every request and reply. Treat that file like a password, because it can contain your login.
5. **Hand it over.** Give an agent a cleaned copy and ask for a **client**: a small piece of code that asks for the same data without the original screen.

The request often looks no scarier than this:

```http
GET /api/v1/timetable?stop=42 HTTP/1.1
Host: bus.example

{ "stop": "Foyle Street", "next": [ { "route": "4", "due": "08:12" } ] }
```

*(A made-up service, but a very normal shape.)*

Once you can see that, you do not need the banner, the pop-up or the map that takes nine seconds to load. You need `route` and `due`.

### The tools people use for this

| Tool | What it does |
|---|---|
| Browser developer tools | Shows a site's requests. Free, and already installed. |
| [mitmproxy](https://mitmproxy.org/) | An open source proxy that sits between an app and the internet, so you can read traffic from apps as well as websites. |
| [mitmproxy2swagger](https://github.com/alufers/mitmproxy2swagger) | Turns recorded traffic into an OpenAPI file, the standard way to describe an API. |
| [reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | Watches you browse, then has your coding agent write and check a client. It hides credentials it recognises from the model by default. |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Lets an agent drive a real browser, for sites with no usable API underneath. |
| [REA (Reverse Engineer Anything)](https://github.com/morluto/rea) | Gives a coding agent tools for looking inside desktop apps, phone apps, games and websites, on your own computer. It shows the evidence behind each answer. |
| [GhidraMCP](https://github.com/LaurieWired/GhidraMCP) | Connects an agent to Ghidra, for taking compiled programs apart. Deep end only. |

REA is the one everybody is talking about. It appeared in April and had more than 516,000 stars on GitHub when I checked on 30 December. For a website, start with the browser tools above. They are usually enough, and you will understand what you built.

## Job two: build the screen you wanted

A **coding agent** is an AI model that can write code and also run it. That second half matters. Simon Willison's definition of an agent is the one I use: it ["runs tools in a loop to achieve a goal"](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/). It writes something, runs it, reads the error and goes again.

There are plenty to choose from. In [Stack Overflow's 2026 developer survey](https://survey.stackoverflow.co/2026/ai/data/ai-code-agent), Claude Code came top among the people who answered that question at 65.5%, then GitHub Copilot at 58.7% and Codex at 29.5%. OpenCode, which is open source, had 13.6%. Pick one and learn it properly. The method matters more than the badge.

What works for me is boring:

- **Describe the glance.** I start with what I want to know when I look at the screen, and leave the features for later. "What is on today, and is anything broken?" is a good brief.
- **Use made-up data first.** Get the layout right with dummy values. The screens above use them, which is also why I can show them to you.
- **Keep the screen stupid.** Put the work on a server and let the screen display the result. It is why a 2013 Kindle can manage a markets page.
- **Start from someone else's work.** My TV home screen began as an open source project with a generous licence. I changed what I wanted and took out what I did not need. That is allowed, and it is faster.
- **Use it for a week.** You will find out that the thing you were sure you needed is the thing you never look at.

## Vibe coding is not the whole story

Andrej Karpathy coined **vibe coding** in February 2025 for a style where you "forget that the code even exists". He was describing throwaway weekend projects. It has since been stretched to cover anything an AI helped with, and [Willison argues that this loses something](https://simonwillison.net/2025/Mar/19/vibe-coding/). I agree.

His term for the other thing is **agentic engineering**: building software with coding agents, while a person still decides, checks and answers for the result.

![Two columns. Vibe coding: nobody reads the code, fine for a throwaway. Agentic engineering: the agent types, a person sets limits, tests and answers for it](../../assets/blog/some-apps-should-only-have-one-user/vibe-or-engineering.webp)

The difference shows up when an app leaves the house. In 2025 the security company Escape gathered 5,600 publicly available vibe-coded apps and tested about 1,400 of them. [It reported](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/) nearly 2,000 high-impact issues, more than 400 exposed secrets and 175 cases of exposed personal information. Escape sells security tools, so read it with that in mind. The sample was also public apps only, which is rather the point.

An app with one user has an advantage here. It does not need to be on the internet at all.

My rules:

- **Keep it private.** At home, on your own network, with no public address.
- **Read before you write.** Let it show things for a good while before it can change things.
- **Keep secrets out of the chat.** Passwords and keys belong in a proper secret store, not in a prompt or in the code.
- **Only your own things.** Your devices, your accounts, your data.
- **Expect it to break.** A private API can change on any Tuesday without telling you. Have the app say "no data since 09:00" and never show old numbers as if they were new.

## Is this allowed?

I am not a lawyer, and this is not legal advice. It is worth knowing the shape of it, though.

In the UK, the law is friendlier than most people expect. Someone with a lawful copy of a program may ["observe, study or test"](https://www.legislation.gov.uk/ukpga/1988/48/section/50BA) how it works, and a contract term that tries to forbid that [is void](https://www.legislation.gov.uk/ukpga/1988/48/section/296A). **Decompiling**, which means turning a finished program back into readable code, is [much narrower](https://www.legislation.gov.uk/ukpga/1988/48/section/50B). It has to be necessary for making something that works with the original, and you cannot use it to build a near copy.

Those rules are about copyright in programs. They do not give you a right to somebody's server, to other people's data, or to keep your account after breaking a site's terms. In the US the picture is different again, and the [EFF's guide](https://www.eff.org/issues/coders/reverse-engineering-faq) is a sensible place to start.

If you would be uncomfortable explaining it to the people who run the service, that is usually your answer.

## Where this goes in 2027

Gartner, the analyst firm, put **disposable applications** on its list of [strategic technology trends for 2027](https://www.networkworld.com/article/4238030/gartners-top-tech-trends-for-2027-expand-and-constrain-ai-capabilities.html). It means software built for one purpose and intentionally retired when that purpose is done. Its prediction is that by 2030, leading organisations will be pushed to make 80% of new applications disposable and easy to replace. Treat the number as a forecast. The direction looks right to me.

Three other things I would watch:

- **The harness becomes the product.** A **harness** is the software around a model: its tools, its memory, its permissions and its checks. Addy Osmani's *Agentic Engineering* passes on the shortest version, from LangChain's Viv Trivedy: an agent is a model plus a harness. AI coding agent harnesses are on the same Gartner list. In LangChain's [survey of 1,106 people](https://www.langchain.com/state-of-agent-engineering), run in November and December 2026, knowledge connections and memory were among teams' top harness priorities.
- **Interfaces made on request.** This is **generative UI**: the model answers with a working screen instead of a paragraph. [MCP Apps](https://modelcontextprotocol.io/extensions/apps/overview) already lets a tool return an interactive panel inside a chat, and [A2UI](https://a2ui.org/) does a similar job across web, phone and TV. Some personal apps will only exist for the length of a question.
- **Companies pick a side.** Some will publish clean APIs because agents are now customers. Others will lock the door harder. I know which ones I will be paying.

So what is left for an engineer? There is some data on this. [Anthropic studied about 400,000 Claude Code sessions](https://www.anthropic.com/research/claude-code-expertise) and found that people made roughly 70% of the planning decisions, meaning what to do and what counts as done. The agent made roughly 80% of the decisions about how to carry it out. It is their own product and an observational study, so hold it loosely.

I think what is left is the parts that were always the job. Knowing which problem is worth solving. Deciding what the thing may touch. Proving it works, and noticing when it stops. Typing was never the hard bit. It was just the bit that took all evening.

## Start with one screen

Pick a screen you look at every day and wish was different. A timetable. A bin calendar. The heating. Write one sentence saying what you want to know when you look at it, and build only that.

It will not scale. It will never have a second user. Mine doesn't, and I look at it every morning.

## The words, in one place

- **API**: the agreed way two pieces of software ask each other for things.
- **Reverse engineering**: working out how something works from the outside.
- **HAR file**: a browser's recording of every request and reply. It can contain your login.
- **Client**: code that talks to a server on your behalf.
- **Coding agent**: an AI model that writes code, runs it and reacts to the result.
- **Harness**: everything around the model that gives it tools, limits and checks.
- **Vibe coding**: building with AI without reading the code.
- **Agentic engineering**: building with coding agents while a person stays responsible.
- **Malleable software**: software its users can reshape.
- **Disposable application**: software built for one purpose, then retired deliberately.
- **Generative UI**: a screen the model makes for you on the spot.

There are diagrams for several of these in the [AI glossary](/ai/#glossary), and for [one server, many screens](/self-hosting/#idea-one-server-many-screens) on the self-hosting page.

## References

- Robin Sloan, [An app can be a home-cooked meal](https://www.robinsloan.com/notes/home-cooked-app/), February 2020
- Geoffrey Litt, Josh Horowitz, Peter van Hardenberg and Todd Matthews, [Malleable Software](https://www.inkandswitch.com/essay/malleable-software/), Ink & Switch, 2025
- Simon Willison, [Not all AI-assisted programming is vibe coding](https://simonwillison.net/2025/Mar/19/vibe-coding/), March 2025, which quotes Andrej Karpathy's original post in full
- Simon Willison, [What is agentic engineering?](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/)
- Stack Overflow, [2026 Developer Survey: AI code agents](https://survey.stackoverflow.co/2026/ai/data/ai-code-agent), data under the ODbL licence
- Tom's Hardware, [Solo developer rebuilds Adobe Creative Suite in Rust using Claude](https://www.tomshardware.com/software/video-editing-graphic-design/solo-developer-rebuilds-adobe-creative-suite-in-rust-using-claude-releases-it-free-to-all-targets-100-percent-parity-in-one-month-despite-piracy-claims-and-safety-warnings), October 2026
- Digital Trends, [The Adobe clones are real, but so is the work left to finish them](https://digitaltrends.com/computing/artcraft-free-adobe-clones-have-promise-but-are-they-ready/)
- REA, [Reverse Engineer Anything](https://github.com/morluto/rea), star count read on 30 December 2026
- Escape, [How Escape studied the security of vibe-coded apps](https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/), October 2025, updated December 2026
- Anthropic, [Agentic coding and persistent returns to expertise](https://www.anthropic.com/research/claude-code-expertise), 2026
- Addy Osmani, *Agentic Engineering*, O'Reilly, early release
- Network World, [Gartner's top tech trends for 2027](https://www.networkworld.com/article/4238030/gartners-top-tech-trends-for-2027-expand-and-constrain-ai-capabilities.html), October 2026
- LangChain, [State of Agent Engineering](https://www.langchain.com/state-of-agent-engineering), December 2026
- Model Context Protocol, [MCP Apps](https://modelcontextprotocol.io/extensions/apps/overview)
- Copyright, Designs and Patents Act 1988, sections [50B](https://www.legislation.gov.uk/ukpga/1988/48/section/50B), [50BA](https://www.legislation.gov.uk/ukpga/1988/48/section/50BA) and [296A](https://www.legislation.gov.uk/ukpga/1988/48/section/296A)
- EFF, [Reverse Engineering FAQ](https://www.eff.org/issues/coders/reverse-engineering-faq)

---

*Diagrams, cover and the dummy-data Kindle screens are my own.*
