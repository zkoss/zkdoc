---
title: "zclass and Scoped Class Names"
description: "How getZclass() and $s(subId) build z-yourwidget-part class names, why the server default is never transmitted, and when a literal z- class is acceptable."
---

Every class name your component puts in the DOM should be derived from one
string: its `zclass`. Do that, and a single `setZclass()` call re-skins the whole
component, your CSS cannot collide with anyone else's, and your stylesheet reads
as one family of selectors. Write literals instead and each of those three
properties has to be maintained by hand.

# $s(subId) is your class-name namespace

`$s()` on
[zk.Widget](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html#_s)
answers the zclass itself. `$s(subId)` appends a hyphen and your sub-id, so with
zclass `z-simplelabel` the widget's own JavaScript and its molds share one
vocabulary:

| Call | Result |
|------|--------|
| `this.$s()` | `z-simplelabel` |
| `this.$s('inner')` | `z-simplelabel-inner` |
| `this.$s('fancy')` | `z-simplelabel-fancy` |

The result is XML-encoded and memoized per sub-id, so calling `$s('inner')` in a
loop costs nothing after the first call. Your stylesheet then mirrors the calls
one-for-one — this is the whole of the lab component's CSS apart from its second
mold's rule:

```css
/* The class names below are what this.$s('inner') produces on the client:
   getZclass() returns "z-simplelabel", and $s('inner') appends "-inner". */
.z-simplelabel {
	display: inline-block;
	font-family: var(--zk-base-content-font-family);
}

.z-simplelabel-inner {
	padding: 0.2em 0.4em;
}
```

Nesting in a preprocessor produces the same names: ZK's own `signature`
component writes `&-toolbar` inside `.z-signature`, and nests `&-undo` inside
`&-tool-button` so that it composes `z-signature-tool-button-undo` — matching
the two names its mold asks for as `$s('toolbar')` and `$s('tool-button-undo')`.

# Give the server the matching default

The client derives its own default: `getZclass()` returns `'z-' + widgetName`,
and `widgetName` is the **lowercased last segment** of the registered widget
class name. The package is ignored, so `com.foo.SimpleLabel` and
`labts.SimpleLabel` — two different widget classes — both default to
`z-simplelabel` and therefore share every `$s()` string and every CSS rule. The
lab puts both on one page and asserts precisely that.

On the server, override
[getZclass()](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zk/ui/HtmlBasedComponent.html#getZclass())
to answer the same string, null-safely:

```java
	@Override
	public String getZclass() {
		// The CSS class prefix the mold and the client-side $s() both build on.
		// Returning a null-safe default here is what lets a page override it with
		// setZclass() without the mold having to care.
		return _zclass == null ? "z-simplelabel" : _zclass;
	}
```

That override is a convenience for server-side code, not a mechanism. It is
worth knowing why: `renderProperties` transmits the `_zclass` **field**, not
`getZclass()`, and the field is still null when only your override supplies a
default. Nothing about zclass crosses the wire at first paint, and the client
computes `'z-' + widgetName` by itself.

So the two defaults agree only because you made them agree. A server default
that is not `z-` plus the lowercased simple name of your **widget** class puts
the two halves permanently out of step, and no server-side test can see it — the
lab pins the rule rather than the literal for exactly that reason.

# setZclass rebuilds, setSclass patches

The two class properties behave differently at runtime, and the difference
decides how much code you have to write.

`setZclass()` empties the `$s()` memo and re-runs the mold, so every
`$s()`-derived class in your DOM follows the new value with no extra code. The
lab drives `setZclass('my-label')` in the browser and asserts that the
sub-element's class becomes `my-label-inner` and no longer carries
`z-simplelabel-inner`.

`setSclass()` only rewrites the root node's `className`, through
`updateDomClass_()`. Nothing else in your subtree is touched. That is fine while
sub-elements use `$s()`, and it is a bug the day you copy a class onto a
sub-element by hand — then override `updateDomClass_()` so the copy is refreshed
too.

One caveat on the memo: only `setZclass()` clears it. Assigning `_zclass`
directly leaves the previously computed strings in place forever, which the lab
demonstrates in a single round trip — `$s('inner')` still answers
`z-simplelabel-inner` after `_zclass` is poked, and only changes once
`setZclass()` runs.

# The emitted order is sclass first, zclass second

`domClass_()` writes the `sclass` before the `zclass`. With `sclass="foo"` on a
component whose zclass is `z-simplelabel`, the root element's class attribute is
exactly:

| Component | Rendered class attribute |
|-----------|--------------------------|
| `<simplelabel/>` | `z-simplelabel` |
| `<simplelabel sclass="foo"/>` | `foo z-simplelabel` |

ZK's own client-side API doc shows the reverse order in its example text; the
shipped code and the lab's browser assertion both produce sclass first. Write
your tests against the real order.

Two related details are worth knowing before you assert on that attribute.
`domClass_()` re-appends any `z-flex*` class it finds on the live node once the
widget is bound, so its output is not identical between first paint and a later
rerender. And the flex classes aside, a component with no `sclass` renders the
zclass and nothing else — which is what makes an exact-string assertion possible
at all.

# When a literal z- class is acceptable

Rarely. Of the 107 mold files under ZK 10's `zul` widget packages, 43 call `$s(`
and only 18 contain a literal `z-` class — and every literal in those 18 is a
framework-global utility that is deliberately *not* scoped to a zclass:
`z-icon-times`, `z-icon-angle-left`, `z-clear`, `z-paging-icon`, `z-focus-a`.
Those three counts are a hand survey of ZK's source tree, re-verified on
2026-08-04; the lab's suite can only scan the lab's own molds.

The rule to apply: a class that must follow the widget's zclass goes through
`$s()`; a literal is acceptable only for a class defined once for the whole
framework or library. The lab enforces this on itself with a scan over its own
mold files that rejects any literal `z-` token other than a `z-icon-*` glyph
class — a cheap check worth copying into your own build.

# Summary

- `$s(subId)` is `getZclass() + '-' + subId`, memoized and XML-encoded; your
  stylesheet's selectors mirror the calls.
- The client default is `'z-' + widgetName`, where `widgetName` is the
  lowercased last segment of the widget class name — the package is ignored.
- Override the server's `getZclass()` to return the same string. It is never
  transmitted; matching it is a convention you have to uphold.
- `setZclass()` clears the memo and re-runs the mold; `setSclass()` only patches
  the root node.
- The rendered order is `sclass` then `zclass`.
- Reach for a literal `z-` class only for a genuinely framework-wide utility.
