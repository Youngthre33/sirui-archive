# AI Tickets

[Sirui · Young thre3](https://youngthre33.github.io/sirui-archive/en/about/) · Project · Recorded on 2026-12-22 · [Read online](https://youngthre33.github.io/sirui-archive/en/works/ticket-app/)

Related skills · [AI application development](https://youngthre33.github.io/sirui-archive/en/skills/ai-applications/) · [Python](https://youngthre33.github.io/sirui-archive/en/skills/python/) · [Knowledge retrieval](https://youngthre33.github.io/sirui-archive/en/skills/retrieval/)

> I built an AI assistant that organizes customer issues, looks up reference material and suggests what to do next. A person reviews and confirms any change to a ticket.

This is the project I’ve stuck with throughout my studies in Forward Deployed Engineering (FDE). I use the same ticketing app for everything I’m learning, reading the code by following real requests through the system.

## What you can do with a ticket
Enter a customer’s question and the system assigns the ticket a number. When you ask for a suggestion, the page shows a summary, a category, a priority level, the reasoning behind the assessment and a next step. The ticket keeps its original status throughout.

## How I check an answer
There are separate places to look up existing tickets and ask questions about the material in the knowledge base. Say you want to know a product’s capacity. Select the option to ask about reference material, expand the sources and check each number in the answer against them. I use sample materials here for practice.

## What I’m practicing
When someone says, “Mark this ticket as in progress,” the system first shows a preview. I want to be able to trace the calls through the code and pinpoint where the preview comes from, which request actually writes to the database and what the program does if the ticket’s status has changed in the meantime.

I built this as a personal learning project with help from AI.

Project · [AI Tickets on GitHub](https://github.com/Youngthre33/fde-90-days-/tree/main/ticket_app)
