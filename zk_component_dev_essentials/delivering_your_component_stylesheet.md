---
title: "Delivering Your Component's Stylesheet"
description: "Declare component CSS with css-uri, understand the single aggregated zk.wcs response, and choose between a plain .css file and a .css.dsp."
---

Your component's CSS is not a page asset — it belongs to the component and has
to arrive wherever the component is used, including inside a jar that the
application never edits. ZK gives you one declaration for that, and it behaves
differently from a `<link>` in ways worth knowing before you debug the first
missing rule.

# Declare it with css-uri

Add `<css-uri>` to the mold in your
[language-addon]({{site.baseurl}}/zk_component_dev_essentials/the_language_addon):

```xml
		<mold>
			<mold-name>default</mold-name>
			<!-- Resolved relative to the directory holding zk.wpd. -->
			<mold-uri>mold/simple-label.js</mold-uri>
			<!-- NOTE: css-uri is language-wide - it loads on every page of the
			     application, not only where this mold is used. -->
			<css-uri>css/simplelabel.css.dsp</css-uri>
		</mold>
```

A relative value is rewritten to `~./js/` plus your **widget** package as a path,
plus the value — so `css/simplelabel.css.dsp` on widget package `com.foo` resolves
to `~./js/com/foo/css/simplelabel.css.dsp`, which is classpath
`/web/js/com/foo/css/simplelabel.css.dsp`. Put the file there and no further
configuration is needed.

The element accepts no EL. A `${...}` in a `<css-uri>` value is not ignored and
not reported to the browser: it aborts the parse of that language-addon at that
point, so the declaration and everything after it in the file silently never
load, and the only trace is a line in the server log. The lab feeds such an addon
to ZK's own loader and asserts that asymmetry — the component declared before the
bad value is registered, the one declared after it is not.

# css-uri is language-wide, not mold-scoped

The declaration sits on a mold, and that is the one misleading thing about it.
The URI is added to the **language's** CSS list, so once any component in your
addon declares it, the stylesheet loads on every page of the application — not
only on pages that use that mold, and not only on pages that use your component
at all. The lab proves this with a fixture containing only a second component
whose mold declares no `<css-uri>` whatsoever; the rules still apply.

Two practical consequences. Scope every selector under your zclass, because your
CSS is present even where your component is not. And do not worry about
declaring the same URI on several molds or components: the list is a set, so
duplicates collapse — ZK's own `zul` language declares 78 `<css-uri>` elements
that resolve to 32 distinct URIs.

# One request, many stylesheets

Your stylesheet is never fetched by its own URL and never appears as its own
`<link>`. The page head carries a single stylesheet link, to the language's
aggregated CSS resource, and ZK server-side-includes every registered CSS URI
into that one response.

<pre>
  yours   css/simplelabel.css.dsp       -.
  ZK      zul/css/norm.css.dsp           +-->  zk.wcs  -->  ONE response
  ZK      zul/font/font-awesome.css.dsp -'                  ONE link tag
</pre>

The lab asserts all three halves of that on a live page: exactly one link whose
href ends in `zk.wcs`, zero links mentioning the component, and the component's
rules nevertheless present in the browser's CSSOM and applying to the element. It
also fetches that one response and finds `.z-simplelabel`, `.z-simplelabel-inner`
and `.z-simplelabel-fancy` inside it, next to ZK's own `--zk-*` definitions.

The link's href shows the `~./` URL shape:
`<contextpath>/zkau/web/<cache-segment>/zul/css/zk.wcs`. The opaque middle
segment is one cache-busting hash per deployment: the lab asserts that it is 1-8
hex characters, that it is not the ZK version string, and that a second `~./` URL
on the same page — one the server emits through a different code path — carries
the identical segment. ZK recomputes it from the running build, so an upgrade
cannot leave browsers on a stale stylesheet; that last step is read from ZK's own
code rather than measured, because no test can upgrade ZK underneath itself.

Because your CSS rides inside that response, it inherits its caching. During
development set the library property `org.zkoss.zk.WCS.cache` to `false`: one
switch covers both server-side caches — the `.wcs` aggregation and the `.css.dsp`
interpretation — so the running server serves the edited file with no restart. It
does not change what the browser was told: the aggregated response still goes out
with a year-scale `Cache-Control` — `public, max-age=31536000` under the default
configuration, from `hours = 8760` in `WcsExtendlet`, which a `ThemeProvider` can
override. So set `org.zkoss.web.classWebResource.cache` to `false` as well (or
reload with the browser cache bypassed), or you will keep looking at the copy the
browser already has.

# Choose a plain .css unless you need EL

Three forms are available, and ZK does not validate the extension of a
`<css-uri>` value at all.

| Form | Use it when |
|------|-------------|
| `.css` | Always, unless a rule needs a value only the server knows. |
| `.css.dsp` | A rule needs server-side EL — chiefly a classpath resource URL. |
| `.less` | Never as a `<css-uri>` value. ZK authors its own stylesheets in LESS and its build generates the `.css.dsp` files that ship; `less` has no interpreter registered at runtime, so point `<css-uri>` at your compiled output. |

Start with a plain `.css`. A resource whose extension has no interpreter is
streamed verbatim into the aggregated response, so the delivery path and the
resulting rules are the same as for a `.css.dsp` whose content is plain CSS.
Every rule in the lab's stylesheet is plain CSS except the one that genuinely
needs the server: `.z-simplelabel-fancy` resolves its `background-image` through
`c:encodeThemeURL`. The lab's test fixtures also declare a second `<css-uri>` that
points at a plain `.css`, and it arrives in the same aggregated response byte for
byte as written, its rule applying exactly as the `.css.dsp`'s do.

Reach for `.css.dsp` when a declaration genuinely needs the server. The one case
that recurs is a resource shipped inside your own jar, where hard-coding a URL
would break under a different context path or ZK build:
`url(${c:encodeThemeURL("~./js/com/foo/img/dot.png")})`. That expression needs
the core taglib declared at the top of the file:

```jsp
<%@ taglib uri="http://www.zkoss.org/dsp/web/core" prefix="c" %>
```

The need is narrower than it looks: of the 35 `.css.dsp` files in the released ZK
10.3.0.1 `zul` jar, only 9 contain any `${...}` at all, and almost every
expression in those is an `encodeThemeURL` call.

Every figure on this page that counts ZK's own artifacts was measured against the
released ZK 10.3.0.1 `zul` jar: that one, the 78 `<css-uri>` elements above, and
the 842 `--zk-*` properties below. So were its statements about what ZK ships —
that no shipped component calls `zk.loadCSS`, that nothing in ZK 10's own
stylesheets reads the ZK 5 theme variables, and that the jar's `.css.dsp` files
are generated from `less/` sources that have no `.css.dsp` counterpart in the
source tree. None of that is covered by the lab's suite, which observes only the
lab's own component. Counting the working source tree instead gives different
numbers — 85 `<css-uri>` elements over 39 URIs — so check which corpus a figure
names before you rely on it.

One trap if you do use EL. An unresolved expression writes **nothing** rather
than failing, so `font-family: ${fontFamilyC};` is served as `font-family: ;` —
an invalid declaration the browser drops in silence while the rest of the rule
still applies. In particular, do not copy the ZK 5-era theme variables
(`fontFamilyC`, `fontSizeM` and friends) from old examples: they are populated
only by a `ThemeProvider`, and nothing in ZK 10's own stylesheets uses them.

No `*.dsp` servlet mapping is required in `web.xml` for any of this. A
`.css.dsp` reached through `<css-uri>` is interpreted in-process, so the servlet
container never sees a `.dsp` request. That was confirmed by removing both the
mapping and the `zweb-dsp` dependency from the lab and observing a byte-identical
aggregated response.

# Follow the theme with CSS custom properties

Since ZK 10.3.0 the shipped base stylesheet defines 842 `--zk-*` custom
properties on `:root`, and ZK's own LESS variables are thin aliases for them.
That is what makes a plain `.css` sufficient for a third-party component: read
the same properties and your component follows the application's theme with no
LESS toolchain, no DSP and no build step.

```css
.z-simplelabel {
	display: inline-block;
	font-family: var(--zk-base-content-font-family);
}
```

The lab pins this from both ends — that the property is defined on `:root`, and
that the component's declaration parsed as valid CSS and resolved to the same
value an unstyled control element does not get.

# When to use stylesheet instead

`<stylesheet>` is a different mechanism, not a synonym. It is a root-level child
of `<language-addon>`, and it becomes its own `<link>` in the page rather than
being folded into the aggregate. It also passes through the theme machinery, so
an application can switch it off from `zk.xml` with `<disable-theme-uri>`.

Use `<css-uri>` for a component's own stylesheet. Use `<stylesheet>` only when
you need a separate link — a media-conditional sheet, or one you want
applications to be able to disable. See
[ZK Client-side Reference: stylesheet]({{site.baseurl}}/zk_client_side_ref/stylesheet)
for its attributes.

For the rare stylesheet that must load lazily or conditionally at runtime,
`zk.loadCSS(href, id, media, callback)` injects a `<link>` from the client. Treat
it as an escape hatch: no component ZK ships uses it.

# Summary

- Declare component CSS with `<css-uri>` on the mold; a relative value resolves
  under `~./js/<widget-package-as-path>/`.
- The URI is language-wide, so scope every selector under your zclass. Duplicate
  declarations collapse.
- ZK includes it into the language's single aggregated CSS response; there is no
  per-component `<link>` and no separate request.
- Write a plain `.css` by default; use `.css.dsp` only for a rule that needs
  server-side EL, such as a classpath image URL.
- An unresolved EL writes nothing and produces an invalid declaration — do not
  copy the ZK 5 theme variables.
- Read `var(--zk-*)` custom properties to follow the application's theme without
  a build step.
- While developing, set `org.zkoss.zk.WCS.cache` to `false` so the server rebuilds
  the response, and `org.zkoss.web.classWebResource.cache` to `false` so the
  browser is not told to keep it for a year.
