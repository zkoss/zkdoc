---
title: "Evaluator's Guide: Choosing a Web UI Framework"
description: "A practical evaluator's guide to choosing a web UI framework — real implementation comparisons across ZK, React, Angular, Vaadin, Wicket, and Thymeleaf."
permalink: /eval-guide
---
# Evaluator's Guide: Choosing a Web UI Framework 
*A practical, project-based guide for developers, architects, and teams*

Choosing a UI framework is one of those decisions that feels small at the time — and then shapes everything that follows.

The wrong choice doesn't break your project on day one. It slows you down gradually. New developers take longer to get productive. Simple features require workarounds.

Most framework comparisons are written from the outside — theoretical benchmarks, popularity charts, and opinion pieces disconnected from real project experience. We took a different approach. We built the same applications across six solutions and documented what we found. The results are here, and the applications and measurement reports they come from are public at [zkoss-demo/web-ui-framework-comparison](https://github.com/zkoss-demo/web-ui-framework-comparison).

## What this guide covers

The guide is organized around how real decisions actually get made — not by reading a comparison matrix, but by starting with your situation and narrowing from there.

- **[Part 1 - How to Choose](/eval-guide/how-to-choose):** walks you through the decision framework — the questions you need to answer about your team, your application, and your constraints before you look at any framework.
- **Part 2 - The Landscape:** surveys the landscape — client-side frameworks, server-side frameworks, and non-framework options — so you know what you're choosing between.
- **Part 3 - Right Tool for Right Job:** maps use cases to frameworks. Not one-size-fits-all recommendations, but honest guidance for different team profiles and project types.
- **Part 4 - Deep Dive:** the core technical content: side-by-side comparisons built from our real test applications. We built three applications — a simple internal 3-element app, a more typical app with dashboards, tables and calendar components, and a high-volume data and real-time interaction scenario — and compared how each framework handled them. We also examined WCAG accessibility compliance separately, since framework-level accessibility support applies regardless of application size.
- **Part 5 - Migration & Real-World Decisions:** covers migration — if you're on a legacy stack and wondering whether to move, or already committed to moving and figuring out how.
- **Part 6 - AI & Future:** looks ahead at how AI-assisted development is changing what frameworks are responsible for — and what that means for your decision today.

## How to read this guide

- **If you're just starting to evaluate:** begin with Part 1, especially the [How to Choose](/eval-guide/how-to-choose) page. Answer the questions about your context first. The framework comparison will mean much more once you know what you're optimizing for.
- **If you already know your context and want direct comparisons:** jump to Part 3 (mapping) or Part 4 (deep comparison). The decision matrix in Part 3-2 is a fast summary.
- **If you're evaluating ZK specifically:** Part 4 covers ZK head-to-head against every major alternative.
- **If you're thinking about migration:** go directly to Part 5.

Looking for a focused answer? Start with our [practical selection guides](/eval-guide/selection-guides) for [Java teams](/eval-guide/java-web-ui-frameworks-for-java-teams) and [Spring Boot applications](/eval-guide/choosing-ui-framework-spring-boot-application). Each article can be read independently and links to the detailed comparisons and supporting research.
