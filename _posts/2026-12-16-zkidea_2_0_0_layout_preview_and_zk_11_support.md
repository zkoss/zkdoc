---
author: hawk
date: 2026-12-16
version: ZK 10/11
category: small-talk
title: "ZK IntelliJ Plugin 2.0: Improved ZUL Layout Preview and ZK 11 Support"
description: "Version 2.0 of the ZK IntelliJ IDEA plugin improves Layout Preview with your theme and zk.xml settings, and adds version-aware completion for ZK 11 and Marble."
---

Version 2.0 of zkidea, the ZK plugin for IntelliJ IDEA, introduces two major improvements. Layout Preview now reflects your project's theme and configuration more accurately, and code completion and validation adapt to the ZK version used by each module.

This release also adds support for new ZK 11 components and Marble utility classes, along with several improvements to everyday ZUL editing.

## Improved ZUL Layout Preview

Layout Preview lets you see the initial layout of a `.zul` page directly in IntelliJ IDEA without deploying your application. In version 2.0, the preview uses more of your project's settings and runs more reliably during long editing sessions.

![Layout Preview split view: ZUL source on the left and the rendered page on the right](/zk_dev_ref/images/zul_preview_hero.png)

**Layout Preview now uses your project's theme and embed settings.** If you specify a preferred theme, `<theme-uri>`, or `<embed>` in `WEB-INF/zk.xml`, the preview now applies those settings. Previously, the preview ignored them, so the same page could look different in the IDE and the browser. Save the file to refresh the preview.

![Layout Preview rendered with the theme from zk.xml](/zk_dev_ref/images/zkidea_2_0_0/marketplace-11-zkxml-preview.png)

**Layout Preview skips project startup code.** Earlier versions ran listeners, renderers, appenders, and service providers registered in files such as `metainfo/zk/zk.xml`, `config.xml`, `lang-addon.xml`, `lang.xml`, logging configuration files, or `META-INF/services`. This could cause unexpected side effects or errors unrelated to the page you were editing.

The preview now skips that startup code. Custom components defined in `lang-addon.xml` still render because the preview keeps their component definitions, JavaScript, and CSS.

**Improved preview stability.** Several fixes help keep the preview up to date and prevent background processes from accumulating.

- After a build, the preview picks up changes to `metainfo/zk/zk.xml` on the classpath without requiring you to reopen the project.
- Idle helper processes stop after a build or a dependency change.
- After each render, the preview releases the threads ZK started for that render.
- If the preview port is already in use, the render process exits cleanly, even with ZK EE evaluation JARs on the classpath.

**Clearer messages for page redirects.** Some pages redirect as soon as they load, for example when an initiator, zscript, or controller calls `Executions.sendRedirect`. Previously, the preview displayed only "not found." It now shows where the page redirected and why, so you can check whether the redirect was intentional.

## ZK 11 support and version-aware code completion

If you maintain modules that use different ZK versions, you can now get suggestions and warnings specific to each module without configuring them manually.

**Code completion adapts to each module's ZK version.** The plugin reads the schemas (`zul.xsd` and `zk.xsd`) from each module's ZK JAR. In a ZK 10 or earlier module, the editor excludes ZK 11 components from suggestions and flags them if you use them. In a ZK 11 module, it suggests new components such as `skeleton` in ZUL and the new `csp-*` elements in `zk.xml`. If the project's ZK JAR hasn't been downloaded yet, the plugin uses its bundled schema.

![A ZK 10 module flags ZK 11 tags, while a ZK 11 module completes them](/zk_dev_ref/images/zkidea_2_0_0/marketplace-02-version-schema.png)

**Code completion and validation for Marble utility classes.** In ZK 11 modules that use the Marble theme, the editor suggests `z-*` utility classes in `sclass` and `class` attributes. Quick Documentation shows each class's CSS and category.

If you type `z-d-flx`, for example, the editor flags the typo and offers a quick fix to replace it with `z-d-flex`. To reduce false positives, the plugin only flags names that differ from a valid class name by a single edit.

![Marble utility class completion with its documentation and a typo warning](/zk_dev_ref/images/zkidea_2_0_0/marketplace-03-utility-classes.png)

**Quick fixes for renamed CSS variables.** ZK 11 renamed some `--zk-*` CSS variables. If a ZK 11 module still uses an old name, the editor highlights it and suggests the new name. You can also use **Fix all in file** to update all flagged names in the current file. This saves you from manually searching for renamed variables when upgrading from ZK 10 to ZK 11.

![A warning and one-step fix for a renamed ZK 11 CSS variable](/zk_dev_ref/images/zkidea_2_0_0/marketplace-04-renamed-css-variables.png)

**Code completion and validation for `stubonlyDescendants`.** This attribute takes component names. A misspelled name silently matches nothing at runtime, so a typo can be easy to miss. The editor now suggests component names as you type and warns you about unrecognized names.

![ZUL component names completed in stubonlyDescendants, with unknown names flagged](/zk_dev_ref/images/zkidea_2_0_0/marketplace-05-stubonly-descendants.png)

## Other editing improvements

- **ViewModel support for runtime bindings.** If you assign a ViewModel at runtime, for example with `@init(arg.viewModel)`, add a comment such as `<!-- @init('com.example.FooVM') -->` as the component's first child. The IDE can then navigate to the class, suggest properties and commands, and support rename refactoring. ZK ignores the comment at runtime.
    ![A hint comment that makes the ViewModel's properties complete](/zk_dev_ref/images/zkidea_2_0_0/marketplace-07-viewmodel-hint.png)
- **Event listener navigation.** Click the lightning-bolt icon in the editor gutter to see a component's event listeners and jump to a handler. The list covers `on*` attributes, `@command`, `forward`, `@Listen`, and composer methods. The plugin also flags `@Listen` selectors and `forward` targets that match nothing.
    ![Gutter popup listing the event listeners of a component](/zk_dev_ref/images/zkidea_2_0_0/marketplace-08-event-listeners.png)
- **Code completion in zscript.** The IDE suggests implicit objects such as `self` and `event`, along with accessible component IDs.
    ![Implicit objects and component IDs offered in an onClick handler](/zk_dev_ref/images/zkidea_2_0_0/marketplace-09-zscript.png)
- **Custom attribute completion.** The IDE suggests names and values for `<custom-attributes>` and shows their defaults and required ZK versions.
    ![Completion of custom-attributes names with their defaults and ZK versions](/zk_dev_ref/images/zkidea_2_0_0/marketplace-10-custom-attributes.png)
- **Keyboard shortcut completion.** When editing `ctrlKeys`, type `#` to see available key names. The editor flags invalid keys.
    ![ctrlKeys completion and an invalid-key warning](/zk_dev_ref/images/zkidea_2_0_0/marketplace-06-ctrlkeys.png)
- **More accurate command completion.** `@command` suggests only `@Command` methods, while `@global-command` suggests only `@GlobalCommand` methods. The plugin also avoids inserting duplicate quotes or extra parentheses.
- **Plugin error reporting.** If the plugin encounters an error, you can submit a report to JetBrains Marketplace directly from the IDE's error dialog.

## Requirements and limitations

- **IntelliJ IDEA 2023.3 or later is required.** The plugin also depends on the Maven and Java plugins.
- **Layout Preview requires JCEF.** It shows the initial page layout without running your application. The preview does not instantiate ViewModels, Composers, or converters, so bound values appear as placeholders. Save your changes to refresh the preview.
- **Marble utility class completion requires ZK 11.** The module must use the Marble theme and have the utility class list included in the ZK 11 JAR. The CSS variable and `stubonlyDescendants` checks also apply only to ZK 11 modules.
- **Event listener analysis is static.** The plugin inspects your code without executing it. It labels listeners it cannot resolve with "(cannot be determined)". Examples include listeners added through `addEventListener` and `@Listen` annotations whose selectors are not constants.

## Getting started

Update zkidea from JetBrains Marketplace. Open a `.zul` file in a ZK project that specifies a theme in `WEB-INF/zk.xml`. Open Layout Preview, make a layout change, and save the file to see the preview refresh.

To try Marble utility class completion, open a ZK 11 module that uses Marble. Type `z-` inside an `sclass` attribute and press **Ctrl+Space** to see the available classes.

You can configure individual inspections under **Settings > Editor > Inspections > ZK** and turn off the event listener icon under **Settings > Editor > General > Gutter Icons**.
