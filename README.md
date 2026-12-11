# ZK Document Website

## About ZK
ZK is a popular Java web UI framework that allows developers to build modern, feature-rich web applications entirely in Java without needing to write JavaScript. It provides a wide range of ready-to-use UI components, a server-centric architecture, and seamless integration with enterprise Java backends.

- [**Website:**](https://www.zkoss.org)  
- [**GitHub (Framework Source):**](https://github.com/zkoss/zk)  

Key advantages of ZK:
- Build complete web UIs in Java with minimal frontend coding
- Large library of pre-built UI components
- Easy integration with databases, REST APIs, and enterprise systems
- Suitable for enterprise apps, internal tools, and complex data-driven UIs

This repository contains the source for the [ZK Documentation website](https://www.zkoss.org/documentation).  

# Maintain with Agent Skill
If you use an AI agent to maintain this documentation, please install agent skill [zk-technical-writer](http://gitlab.potix.com/zk-support/support-agent-skills) and use it to update the content of this repository.

## Features
### Sidebar
support 3 levels of hierarchy. See `nav_list`.


### Document Folder Structure
* each book has its own folder

### highlight the current page in the sidebar
make `page.url` equal to `child.url` with `permalik`:

```yaml
permalink: /get_started/learn_zk_in_10_minutes
```
Because `page.url` ends with `.html` by default.

### Smart 404-Page Redirection
To improve user experience, the `404.html` page contains a client-side script that automatically redirects users. If a user accesses a non-existent URL within a known documentation book (e.g., `/zk_essentials/some_invalid_page`), the script will redirect them to the root of that book (e.g., `/zk_essentials/`). This helps users find their way when following broken or outdated links.

### Clean URLs in Sitemap
The `sitemap.xml` is updated to generate clean URLs by removing the `.html` and `index.html` extensions from page links. This provides more user-friendly and
SEO-friendly URLs.

### Embed Mode
Any documentation page can be loaded in a stripped-down layout that hides the masthead, sidebar, and footer, leaving only the article content. This is intended for embedding doc pages inside other sites via `<iframe>`.

**Triggers** (either is enough):
- URL query param `?embed=1` — e.g. `https://docs.zkoss.org/zk_component_ref/button?embed=1`
- The page is loaded inside an iframe (`window.self !== window.top`) — no query param needed

**How it works:** an inline `<head>` script in the theme's `_includes/head/custom.html` (in the local Minimal Mistakes theme project) adds the class `embed-mode` to `<html>` before paint; CSS in the same file hides the chrome and expands the article to full width. The pattern mirrors the theme's existing `@media print` rules in `_sass/minimal-mistakes/_print.scss`.

**Limitations:** single-page embed only — internal links inside an embedded page do **not** carry `?embed=1` forward. Each pageview must either include the query param or be loaded inside an iframe.



## Preview at Local
* install necessary gem for one time
`bundle install`
* each time just start a local web server
`preview.sh`

Ref: [Setting up your GitHub Pages site locally with Jekyll](https://help.github.com/en/articles/setting-up-your-github-pages-site-locally-with-jekyll)


## Base Theme: [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/)
from: https://jekyllthemes.io/

### Apply Jekyll Remote Theme

Jekyll plugin for building Jekyll sites with any public GitHub-hosted theme

### Apply Local theme
in `Gemfile`
`gem "minimal-mistakes-jekyll", path: "/Users/hawk/Documents/workspace/KEIKAI-SPACE/minimal-mistakes/"`

#### Usage

1. Add the following to your Gemfile

  ```ruby
  gem "jekyll-remote-theme"
  ```

  and run `bundle install` to install the plugin

2. Add the following to your site's `_config.yml` to activate the plugin

  ```yml
  plugins:
    - jekyll-remote-theme
  ```
  Note: If you are using a Jekyll version less than 3.5.0, use the `gems` key instead of `plugins`.

3. Add the following to your site's `_config.yml` to choose your theme

  ```yml
  remote_theme: benbalter/retlab
  ```

### Declaring your theme

Remote themes are specified by the `remote_theme` key in the site's config.

Remote themes must be in the form of `OWNER/REPOSITORY`, and must represent a public GitHub-hosted Jekyll theme. See [the Jekyll documentation](https://jekyllrb.com/docs/themes/) for more information on authoring a theme. Note that you do not need to upload the gem to RubyGems or include a `.gemspec` file.

You may also optionally specify a branch, tag, or commit to use by appending an `@` and the Git ref (e.g., `benbalter/retlab@v1.0.0` or `benbalter/retlab@develop`). If you don't specify a Git ref, the `master` branch will be used.


* from: https://github.com/benbalter/jekyll-remote-theme

## Editor Guidelines
### Sections to remove
* "Version History" section. Using `# Version History(.|\n)*` to find and remove it.
* replace `versionsince` with `supported-since.html version=`

### prepend the image path. 
* replace `!\[\]\(([^)]*)\)` with `![](images/$1)`
* replace `<img src="([^"]*)"` with `<img src="images/$1`
### check page link
* `\[([^\]]+)\]\((https?:\/\/[^\)]+)\)`
### image link
* Books having 1 level, use relative path for images.
* Books having multiple levels, use absolute path for images.


## Books Overview
### Getting Started
Path: /get_started/
Overview: A comprehensive guide for beginners to start developing with ZK framework. Covers basic concepts, setup, and first application development.
Keywords: beginner, setup, first app, basic concepts, quick start

### ZATS Essentials
Path: /zats_essentials/
Overview: Guide to ZK Application Testing Suite (ZATS), covering testing methodologies and tools for ZK applications.
Keywords: testing, ZATS, unit testing, integration testing, test automation

### ZK Calendar Essentials
Path: /zk_calendar_essentials/
Overview: Detailed documentation for implementing and customizing calendar functionality in ZK applications.
Keywords: calendar, scheduling, date handling, events, customization

### ZK Charts Essentials
Path: /zk_charts_essentials/
Overview: Guide to creating and customizing various types of charts and graphs in ZK applications.
Keywords: charts, graphs, data visualization, customization, analytics

### ZK Client-side Reference
Path: /zk_client_side_ref/
Overview: Comprehensive reference for client-side programming in ZK, including JavaScript integration and client-side events.
Keywords: client-side, JavaScript, events, browser, frontend

### ZK Component Development Essentials
Path: /zk_component_dev_essentials/
Overview: Guide to creating custom ZK components, covering component lifecycle, properties, and events.
Keywords: custom components, component development, lifecycle, properties, events

### ZK Component Reference
Path: /zk_component_ref/
Overview: Complete reference of all ZK components, their properties, methods, and usage examples.
Keywords: components, reference, properties, methods, examples

### ZK Configuration Reference
Path: /zk_config_ref/
Overview: Detailed documentation of ZK framework configuration options and settings.
Keywords: configuration, settings, properties, deployment, optimization

### ZK Developer's Reference
Path: /zk_dev_ref/overture/
Overview: Comprehensive guide for ZK developers, covering advanced topics and best practices.
Keywords: development, best practices, advanced topics, architecture, patterns

### ZK Essentials
Path: /zk_essentials/
Overview: Core concepts and fundamental knowledge required for ZK development.
Keywords: fundamentals, core concepts, basics, architecture, components

### ZK Installation Guide
Path: /zk_installation_guide/
Overview: Step-by-step guide for installing and setting up ZK framework in different environments.
Keywords: installation, setup, deployment, environment, requirements

### ZK JSP Tags Essentials
Path: /zk_jsp_tags_essentials/
Overview: Guide to using JSP tags in ZK applications, covering integration and best practices.
Keywords: JSP, tags, integration, web development, servlets

### ZK MVVM Reference
Path: /zk_mvvm_ref/intro/
Overview: Comprehensive guide to Model-View-ViewModel pattern implementation in ZK applications.
Keywords: MVVM, data binding, view model, patterns, architecture

### ZK Pivottable Essentials
Path: /zk_pivottable_essentials/
Overview: Guide to implementing and customizing pivot tables in ZK applications.
Keywords: pivot table, data analysis, reporting, customization, features

### ZK Spring Essentials
Path: /zk_spring_essentials/
Overview: Guide to integrating ZK with Spring framework, covering configuration and best practices.
Keywords: Spring, integration, dependency injection, configuration, best practices

### ZK Studio Essentials
Path: /zk_studio_essentials/
Overview: Guide to using ZK Studio IDE for ZK application development.
Keywords: IDE, development tools, debugging, design, productivity

### Customer's Guide
Path: /customers_guide/
Overview: Information for ZK customers on accessing licensed software, requesting professional support, and planning updates and upgrades.
Keywords: customer, license, support, support hours, upgrade, FAQ

### ZK Style Customization Guide
Path: /zk_style_customization_guide/
Overview: Comprehensive guide to customizing the look and feel of ZK applications.
Keywords: styling, CSS, themes, customization, design

## ZUML Reference
Path: /zuml_ref/
Overview: Complete reference for ZK User Interface Markup Language (ZUML), covering syntax and usage.
Keywords: ZUML, markup, UI, syntax, templates

18 books in total.