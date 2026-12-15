---
title: ZK IntelliJ IDEA Plugin
description: "The ZK IntelliJ IDEA Plugin adds ZUL layout preview, ZK 11 completion and checks, code completion, MVVM binding navigation, live templates, and ZK config validation to IntelliJ IDEA."
---

The ZK IntelliJ IDEA Plugin is a dedicated tool designed to enhance the development experience for ZK applications within the IntelliJ IDEA environment. It provides robust features such as intelligent code completion, syntax validation, and seamless navigation, helping developers to write ZK applications more efficiently and with greater accuracy.

{% include zkidea-install-button.html %}

# ZK 11 Support

{% include supported-since.html version="2.0.0" %}

Plugin version 2.0.0 completes and checks ZK 11 markup, and it follows the ZK version of each module in your project. It requires IntelliJ IDEA 2023.3 or later.

## ZK 11 Schema

The bundled `zul.xsd` and `zk.xsd` cover ZK 11: its new components, `skeleton`, `stubonlyDescendants`, and the `csp-*` elements of `zk.xml`. Invoke basic code completion (**Code > Code Completion > Basic**) in a `.zul` file or in `zk.xml` to complete them.

![ZK 11 components offered in code completion](/zk_dev_ref/images/zkidea_2_0_0/marketplace-01-zk11-schema.png)

## Completion Follows the Module's ZK Version

Completion reads `zul.xsd` and `zk.xsd` from the ZK jar that each module depends on. A module on ZK 10 is no longer offered ZK 11 components, and the editor flags them if they appear. Only when no ZK jar is found on the module's classpath, for example when ZK is declared but not downloaded yet, does the plugin fall back to the schema it downloaded from zkoss.org at startup, and then to its bundled copy.

![A ZK 10 module flags ZK 11 tags, while a ZK 11 module completes them](/zk_dev_ref/images/zkidea_2_0_0/marketplace-02-version-schema.png)

## Marble Utility Classes

Completion, Quick Documentation (**View > Quick Documentation**), and a spelling warning cover the `z-*` utility classes of Marble. A warning appears only when a class is one edit away from a real one, such as `z-d-flx` for `z-d-flex`, and the quick fix offers the correction. `z-icon-*` classes are not checked.

*   **ZK version:** the module must use ZK 11 or later.
*   **Theme:** the page's `zk.xml` must not set `org.zkoss.theme.preferred` to a theme other than `marble`. A theme chosen at run time, by cookie or theme-jar priority, cannot be seen, so it counts as Marble.
*   **ZK 11 declared but not downloaded:** the plugin uses its bundled list, for completion and documentation only, with no warnings.

These classes are checked in `sclass`, in every `*Sclass` attribute of ZUL components, and in `class` on native and XHTML elements. They are not checked in `class`, `zclass` or `style` on ZUL components, or in `@load(...)` and `${...}` values.

![Marble utility class completion with its documentation and a typo warning](/zk_dev_ref/images/zkidea_2_0_0/marketplace-03-utility-classes.png)

## Renamed CSS Variables

ZK 11 renamed some CSS variables. The plugin warns when your code uses a ZK 10 name, such as `--zk-input-disable-color`. The quick fix, `Replace with '<new>'`, changes it to the new name, `--zk-input-disabled-color`, and the IDE's "Fix all" action applies it to the whole file.

The check runs only in ZK 11 modules. It covers `.css` files, `style` attribute values in `.zul` files, and `<style>` content. It skips `.css.dsp` and `.less` files, and in `.zul` files it skips other attributes, comments and zscript. To change its severity, use *Settings > Editor > Inspections > ZK*.

![A warning and one-step fix for a renamed ZK 11 CSS variable](/zk_dev_ref/images/zkidea_2_0_0/marketplace-04-renamed-css-variables.png)

## stubonlyDescendants Names

Invoke basic code completion (**Code > Code Completion > Basic**) in the value of `stubonlyDescendants` to complete component names. An unknown name gets the warning "Unknown ZUL component name". Managed children such as `row`, `listitem`, `treeitem`, `tab` and `comboitem` get a weak warning. Candidates follow the module's schema, so they depend on the ZK version. Values `*`, `null` and empty values, `@...` bindings, and `${...}` are not checked.

![ZUL component names completed in stubonlyDescendants, with unknown names flagged](/zk_dev_ref/images/zkidea_2_0_0/marketplace-05-stubonly-descendants.png)

# Layout Preview for ZUL Files

{% include supported-since.html version="1.0.0" %}

Editing a ZUL page normally means a build-deploy-refresh cycle before you can see what you typed. The Layout Preview removes that cycle: open any `.zul` file and the editor splits in two, with your source on the left and the page ZK actually renders on the right.

![Layout Preview](/zk_dev_ref/images/zul_preview_hero.png)

The right pane is not an approximation. It is the real HTML produced by **your project's own ZK jars**, so component geometry, themes, and add-on widgets look exactly as they will in the browser. No server, no deployment, no build tool run.

## How It Works

The plugin never renders ZUL inside the IDE process. It starts a small helper JVM that loads only your ZK jars and drives ZK's own `DHtmlLayoutServlet` to produce the page's first paint.

```
IntelliJ IDEA                             Helper JVM (started by the plugin)
+-------------------------+               +-----------------------------------+
|  .zul text editor       |  save (Ctrl+S)|  ZK preview launcher              |
|                         | ------------> |    +---------------------------+  |
|  +-------------------+  |               |    | your project's ZK jars    |  |
|  |  Layout Preview   |  |               |    | (DHtmlLayoutServlet)      |  |
|  |  (embedded        |  | <------------ |    +---------------------------+  |
|  |   browser)        |  |     HTML      |                                   |
|  +-------------------+  |               |    your compiled classes: NEVER   |
+-------------------------+               +-----------------------------------+
```

Two consequences follow from that boundary, and they explain almost everything you will see in the preview:

*   **Your own code never runs.** ViewModels, composers, converters, and validators are not loaded. This keeps the preview safe and fast, but it also means data-bound values cannot be real.
*   **Only the first paint is produced.** No AU round trip is simulated, so clicking a button or sorting a grid does nothing.

## Using It

1.  Open any `.zul` file. It opens as a split editor. The three buttons in the editor's top-right switch between editor-only, split, and preview-only.
2.  Edit as usual and **save** (`Ctrl+S` / `Cmd+S`). The preview refreshes a fraction of a second after the file reaches disk. Unsaved edits do not refresh.
3.  The first render shows a one-line banner reminding you that binding values are placeholders. Click **Got it** to dismiss it permanently.

![Edit, save, and the preview refreshes](/zk_dev_ref/images/zul_preview_loop.gif)

Only `.zul` files get the split editor. Other ZK XML files such as `zk.xml` and `lang-addon.xml` keep the plain XML editor. Saving `zk.xml` refreshes the preview; see *Applying zk.xml* below.

## Applying zk.xml

{% include supported-since.html version="2.0.0" %}

The preview applies the preferred theme, `<theme-uri>` and `<embed>` of your project's `WEB-INF/zk.xml`. Saving `zk.xml` refreshes the preview. Only an allow-listed set of rendering-only settings is applied. A setting that names a class is dropped, and a refused setting appears as a notice bar that you can dismiss.

![Layout Preview rendered with the theme from zk.xml](/zk_dev_ref/images/zkidea_2_0_0/marketplace-11-zkxml-preview.png)

## What Renders and What Doesn't

| You wrote | In the preview |
|---|---|
| Components, attributes, layout (`window`, `grid`, `hlayout`, styles) | **Rendered** with real ZK HTML, CSS, and widget geometry |
| EL implicit objects such as `${desktop}`, `${execution}`, `${page}`, `${param}` | **Live**, resolved by ZK's real page evaluation runtime |
| Plain EL over page data, `forEach`, `<variables>` | **Evaluated** |
| MVVM bindings such as `@load`, `@bind`, `@init`, `@save`, `@command` | **Placeholder**: the expression text is shown dimmed, because the ViewModel is never instantiated |
| Model-bound `<grid>`, `<listbox>`, `<tree>` | **Placeholder rows**, so the component keeps its real height instead of collapsing |
| `apply="my.Composer"` and the automatic `BindComposer` | **No-op**, user composers never run |
| Client-side `w:` handlers, for example `w:onClick` | **Runs**, it is ordinary browser JavaScript |
| Server-side listeners, paging, sorting, tree expansion | **Not simulated**, first paint only |
| `<zscript>` | **Runs at compose time**; a missing class produces a formatted error page |

This split is deliberate and permanent. Laying out a page is what the preview does; running your application is not.

## Requirements

The preview renders when all of the following hold. Otherwise the pane explains which one is missing.

*   **ZK on the module's IntelliJ classpath.** The `.zul` file's module must have at least one ZK jar on its resolved runtime classpath as IntelliJ sees it. Declaring ZK as a Maven or Gradle dependency gives you this automatically; a hand-configured module works too if ZK is attached as a module library. ZK sitting only in `WEB-INF/lib` on disk is not enough.
*   **An embedded browser (JCEF).** The preview draws in the IDE's embedded browser. See *When JCEF is Unavailable* below if your IDE runtime has it disabled.
*   **No build tool at render time.** The preview never runs Maven or Gradle and never reads `pom.xml` or `build.gradle`. It reads IntelliJ's resolved project model instead, plus your project's `WEB-INF/zk.xml` for the settings described in *Applying zk.xml*. The render helper is bundled inside the plugin.
*   **No particular project JDK.** The helper needs Java 17 and uses your project SDK when that SDK is 17 or newer; otherwise it quietly falls back to the IDE's own runtime. A project on JDK 8 or 11 previews normally.

## Supported Project Layouts

The preview infers a **docroot** from the file's location so the page is served at its real production URL and its includes and resources resolve the same way they would on a server.

| Layout | Docroot used | Notes |
|---|---|---|
| Maven or Gradle WAR (`src/main/webapp/`) | the `webapp` or `WEB-INF` ancestor | The classic layout, nothing to configure |
| Spring Boot jar (`src/main/resources/web/`) | the classpath `web` root | Served at the production URL, and `~./` resources resolve from the classpath |
| Other or non-standard | nearest content root, else the file's parent | Best effort; some resources may not resolve |

All three ZK path forms resolve in the preview exactly as on a server: absolute (`<include src="/foo.zul"/>`), relative (`<apply templateURI="../foo.zul"/>`), and classpath (`<include src="~./foo.zul"/>`).

## Add-on Support

Commercial and community add-ons render like core components, including their own JS and CSS, so the page looks styled rather than like an unstyled box. ZK Charts, ZK Calendar, Pivottable, Keikai, and ZK CKEditor are all verified against real jars on both the `javax` and `jakarta` servlet variants. The same rules apply: first paint only, and the add-on jar must be on the module's IntelliJ classpath.

## Debugging a Blank or Wrong Render

Sometimes the page renders successfully and your component still is not visible. Right-click inside the preview pane for two tools.

![Preview pane context menu](/zk_dev_ref/images/zul_preview_context_menu.png)

*   **View Rendered HTML** opens the pane's live DOM as a read-only editor tab, with syntax highlighting and `Ctrl+F`. This answers the question a blank pane cannot: is the component missing, or present but hidden? If you find your `<button>` in the dump as a `z-button` element, the problem is CSS or geometry, not rendering. If it is absent, it never composed.
*   **Open DevTools** opens the full Chromium inspector. Use it when the dump is empty too: it is the only view that shows a JavaScript error or a failed resource request.

The browser's own **View Source** entry is removed on purpose. It never worked in an embedded browser, and **View Rendered HTML** replaces it with something more useful for ZK, since a ZK response body is mostly a bootstrap script that the client engine expands into the DOM.

## When a Page Fails to Render

A parse error, a missing `<zscript>` class, or an invalid component hierarchy produces a formatted error page in the preview pane rather than a raw stack dump. It shows the failure phase (parse or compose), the message, the failing `file:line` where ZK can report one, a collapsible stack trace, and a prefilled **Report on GitHub** link.

The report describes your render target, because a render failure is almost always about how the page was set up to render:

```
Plugin:  ZKIdea 1.0.0
IDE:     IntelliJ IDEA 2024.3 (IU-243.1)
OS:      Mac OS X 15.7.3
JDK:     17.0.4.1
Build:   Maven
Layout:  WAR webapp
Servlet: jakarta
ZK jars: zkmax-10.1.0-jakarta.jar, zkex-10.1.0-jakarta.jar, zk-10.1.0-jakarta.jar, ...
```

The last three lines are what make a report actionable: the jar list shows the ZK version, CE versus EE, and any dependency that failed to resolve (a missing `zkex` shows up as an absence), while the layout line explains include and `~./` failures. Only ZK jar file names are listed, never full paths and never your other dependencies.

## Redirects Are Explained

{% include supported-since.html version="2.0.0" %}

A page that navigates away on its first paint, for example through `Executions.sendRedirect` in an initiator, a zscript or a controller, shows where it went and why instead of a bare "not found".

## When JCEF is Unavailable

If the embedded browser cannot run, the pane names the cause instead of just failing, and offers a way through.

![Preview pane when JCEF is unavailable](/zk_dev_ref/images/zul_preview_jcef_unavailable.png)

Switch the boot runtime to a JetBrains Runtime through **Help > Find Action > Choose Boot Java Runtime for the IDE**, or set `ide.browser.jcef.enabled` to `true` in the registry. Meanwhile, the **Open preview in external browser** link renders the same page in your system browser: the preview server keeps working and only the display moves out of the IDE.

## Limitations by Design

*   **First paint only.** Server-side listeners and AU updates such as paging, sorting, and tree expansion are not simulated.
*   **No user-class fidelity.** ViewModels, composers, and converters never load, so MVVM values are placeholders and `@command` is unwired. This is the isolation guarantee, not a gap to be closed later.
*   **Refresh on save**, not on keystroke.
*   **Idle helper JVMs.** One helper per distinct docroot and classpath pair runs while an open preview uses it. It stops about 30 seconds after its last preview closes, and a build or dependency change stops helpers that no open preview uses.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Pane says the module has no ZK | ZK is not on the module's IntelliJ classpath | Declare ZK as a Maven or Gradle dependency and reimport, or attach it as a module library |
| Pane says ZK is declared but the jars are not on disk | The dependency resolves in the build file but the local repository cache is missing | Reimport so the jars are downloaded again |
| A bound value shows as literal text, for example `vm.name` | Expected, the ViewModel does not run in the preview | Not an error; the same page on a real server shows the value |
| A button, click, or sort does nothing | Expected, first paint only | Client-side `w:` listeners do work; server logic is out of scope |
| *Unknown component* is reported for a tag | The jar defining the component is not on the module classpath, most often an add-on dependency that is commented out or failed to resolve | Add the add-on dependency and reimport; it is a classpath problem, not a typo |
| `~./page.zul` reports *Page not found* although it runs under a server | The directory holding `web/` is not a recognized resource root | Mark `src/main/resources` as a resource root and reimport |
| The preview did not update | The file is not saved, or it sits on an unrecognized layout | Save the file, then check the layout table above |
| The pane is blank with no error page | The page composed but painted nothing visible, or a client-side asset failed | Right-click and choose **View Rendered HTML**; if that dump is empty too, choose **Open DevTools** and check Console and Network |

# ZUL File Support

{% include supported-since.html version="0.1.0" %}

The plugin offers comprehensive support for ZUL files, the core of ZK's UI definition.

*   **Code Completion:** Get intelligent suggestions for ZK components, attributes, and events as you type. This helps you write code faster and avoid typos.
    ![Tag code completion](/zk_dev_ref/images/tag_code_completion.png)
    ![Event code completion](/zk_dev_ref/images/event_code_completion.png)
*   **Class Navigation:**
    {% include supported-since.html version="0.1.2" %}
    Quickly navigate from a component tag or a view model reference in your ZUL file directly to the corresponding Java class or method declaration in your project.
    ![Go to declaration](/zk_dev_ref/images/go_to_declaration.png)

## ctrlKeys Completion

{% include supported-since.html version="2.0.0" %}

Invoke basic code completion (**Code > Code Completion > Basic**) after `#` in a `ctrlKeys` value to complete key names such as `home`, `end`, `f1` and `tab`. Each invalid token gets a warning, for example `Unknown navigation key "#pageup"`. Completion does not open automatically while you type.

![ctrlKeys completion and an invalid-key warning](/zk_dev_ref/images/zkidea_2_0_0/marketplace-06-ctrlkeys.png)

## Event Listeners in the Gutter

{% include supported-since.html version="2.0.0" %}

A component with event listeners gets a gutter icon. Hovering shows a summary. Clicking opens a popup that lists every listener, and choosing one jumps to its handler. The list covers the `on*` attributes and `<attribute name="onXxx">`, `@command` and `@global-command`, `forward`, `@Listen` in a `SelectorComposer`, `onX$id` in a `GenericForwardComposer`, plain `onX` in a `GenericComposer`, and client `w:onXxx` listeners. You can also reach the list through *Navigate > Related Symbol*.

The analysis is static, so nothing runs. A listener that cannot be determined statically, such as one added with `addEventListener` in code, is shown with "(cannot be determined)". Two inspections are on by default: an `@Listen` selector that matches no component, and a `forward` target that does not exist in the ID space. To hide the icon, turn off *Settings > Editor > General > Gutter Icons > ZK event listeners*.

![Gutter popup listing the event listeners of a component](/zk_dev_ref/images/zkidea_2_0_0/marketplace-08-event-listeners.png)

## Implicit Objects and Component IDs in zscript

{% include supported-since.html version="2.0.0" %}

Inside `on*` attribute values, `<attribute name="onXxx">` and `<zscript>`, basic code completion (**Code > Code Completion > Basic**) offers the implicit objects (`self`, `page`, `event`, `session`, and others) and the IDs of the components the code can reach, nearest ID space first. Only names are offered: nothing after a `.`, and nothing inside strings or comments. IDs that are not Java identifiers are not offered.

![Implicit objects and component IDs offered in an onClick handler](/zk_dev_ref/images/zkidea_2_0_0/marketplace-09-zscript.png)

## custom-attributes Completion

{% include supported-since.html version="2.0.0" %}

Inside `<custom-attributes>`, basic code completion (**Code > Code Completion > Basic**) completes attribute names and their values. Names include the ZK library properties that can be set at page or component scope; typing `rod`, for example, finds `org.zkoss.zul.listbox.rod`. Each item shows its default value, the ZK version it appeared in, an EE marker where it applies, and its restrictions. Only properties introduced at or before your module's ZK version are offered, and all are offered when the version is unknown. Values are completed for `scope`, `composite`, `true`/`false` and enumerated values. Nothing is validated.

![Completion of custom-attributes names with their defaults and ZK versions](/zk_dev_ref/images/zkidea_2_0_0/marketplace-10-custom-attributes.png)

# ZK Configuration File Support

The plugin provides content assistance and validation for ZK's XML configuration files. To enable these features, you should either use the default filenames (`zk.xml`, `lang-addon.xml`) or add the appropriate XML namespace to your custom-named files.

*   **`zk.xml` Support:**
    {% include supported-since.html version="0.4.0" %}
    Get code completion and validation for the ZK configuration file `zk.xml`. The namespace is `xmlns="http://www.zkoss.org/2005/zk/config"`.

![Zk config code completion](/zk_dev_ref/images/zk_config_code_completion.png)
 
*   **`lang-addon.xml` Support:**
    {% include supported-since.html version="0.4.0" %}
    The plugin also supports the language addon configuration file, `lang-addon.xml`, with code completion and validate the required elements. The namespace is `xmlns="http://www.zkoss.org/2005/zk/lang-addon"`.
    ![lang-addon.xml code completion](/zk_dev_ref/images/lang_addon_code_completion.png)
    ![lang-addon.xml validate required elements](/zk_dev_ref/images/lang_addon_missing_required_element.png)

# MVVM Development Support

{% include supported-since.html version="0.1.2" %}

For developers using the MVVM (Model-View-ViewModel) pattern, the plugin provides code completion for ZK's MVVM annotations, such as `@init`, `@load`, `@bind`, `@save`, and `@command`.

![Annotation code completion](/zk_dev_ref/images/annotation_code_completion.png)

## Data Binding Navigation
{% include supported-since.html version="0.6.0" %}

*   **Property Navigation**: Jump directly from property references in ZUL binding expressions (e.g., `@load(vm.name)`) to their corresponding Java getter methods in the ViewModel. It supports deep object hierarchies (e.g., `vm.user.name`).
*   **ViewModel ID Navigation**: Quickly navigate from a ViewModel identifier to the corresponding Java ViewModel class.
*   **Command Navigation**: Jump from `@command` or `@global-command` annotation arguments to the server-side methods annotated with `@Command` or `@GlobalCommand`.
*   **Template URI Navigation**: Navigate to static ZUL template file paths referenced within `@load` or `@init` expressions.

## Intelligent Completion
{% include supported-since.html version="0.6.0" %}

*   **ViewModel Property Completion**: Get smart suggestions for properties and methods based on the current ViewModel's type.
*   **Command Name Completion**: Offers a list of valid `@Command` and `@GlobalCommand` names defined in the active ViewModel.
*   **Scope Variable Completion**: Suggests available variables from different ZK scopes, including ViewModel IDs, template variables (e.g., `each`), and custom attributes.

## ViewModel Hint Comment
{% include supported-since.html version="2.0.0" %}

When a ViewModel comes from a runtime expression such as `@init(arg.viewModel)`, the IDE cannot read its class. Add a comment as the first non-whitespace child of the tag that has the `viewModel` attribute, naming the class:

```xml
<!-- @init('com.example.FooVM') -->
```

ZK ignores the comment at runtime. The IDE uses it for navigation and completion of the ViewModel, its properties and its commands. The class name in the comment can be navigated and renamed, and a misspelled name is reported as an error. The comment must be exactly the `@init('...')` call. A resolvable literal `@init('...')` in the attribute takes priority over it.

![A hint comment that makes the ViewModel's properties complete](/zk_dev_ref/images/zkidea_2_0_0/marketplace-07-viewmodel-hint.png)

# Live Templates

{% include supported-since.html version="0.7.0" %}

The ZK plugin now includes a dedicated "ZK" group in IntelliJ Live Templates to accelerate your development. These templates are available automatically upon plugin installation without requiring any manual setup.

## Essential Templates

The plugin provides several "shorthand" abbreviations to quickly generate boilerplate code:

*   **`ns` (ZK Namespace)**: Inserts the four common ZK namespace aliases (`native`, `client/attribute`, `client`, and `xhtml`) into a ZUL tag.
*   **`jspatch` (JS Widget Patch)**: Scaffolds a ZK client-side widget override with a version guard and a best-practice checklist for overriding `zk.override`.

## UI Component Scaffolding

Generate the basic structure of complex ZK components instantly:

*   **`grid`**: Inserts a Grid with two Columns and a sample Row.
*   **`listbox`**: Inserts a Listbox with two Listheaders and a sample Listitem.
*   **`tree`**: Inserts a Tree with two Treecols and a sample Treeitem.

## Runtime and Customization

Plugin-provided templates merge seamlessly with your existing IntelliJ templates. If you already have a "ZK" template group, the plugin's defaults will be added alongside your own. You can customize these templates or reset them to defaults via **Settings → Editor → Live Templates**.

# Maven Project Creation

{% include supported-since.html version="0.1.3" %}

You can create new ZK projects easily using the bundled ZK Maven archetypes. This helps you set up a new ZK project with the correct structure and dependencies quickly.

![Maven archetype](/zk_dev_ref/images/maven_archetype.png)

# Feedback Menu

{% include supported-since.html version="0.4.0" %}

A "ZK Feedback" menu is available under the "Help" menu in IntelliJ IDEA. This provides convenient links to customer support, documentation, and a bug reporting form.

![Zk feedback menu](/zk_dev_ref/images/zk_feedback_menu.png)

## Reporting Plugin Errors

{% include supported-since.html version="2.0.0" %}

Exceptions and freezes attributed to the plugin can be sent to JetBrains Marketplace from the IDE's error dialog, through the platform's own error submitter. If you have enabled automatic error reporting to JetBrains, the report is sent without asking.
