---
title: "Addressing Sub-Elements"
description: "Emit sub-elements as uuid-subId so $n(subId) resolves them, avoid the negative cache, and understand why a component-id selector never reaches inside a widget."
---

Any component larger than one tag has to reach back into its own DOM — to patch
a label, measure a box, or attach a listener to something other than the root.
The lookup is one call, `$n(subId)`, and it works only if the mold wrote the id
that call goes looking for.

# Emit the id the widget will look for

[$n(subId)](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html#_n)
resolves `document.getElementById(this.uuid + '-' + subId)`. So the mold captures
the uuid once and writes it into every sub-element it creates:

```javascript
	var uuid = this.uuid;
	out.push('<span', this.domAttrs_(), '>',
		// The sub-element id convention: "<uuid>-<subId>" is what makes
		// this.$n('inner') resolvable from the widget's JS.
		'<span id="', uuid, '-inner" class="', this.$s('inner'), '">',
```

A hard-coded `id="inner"` fails twice over, and neither failure announces
itself. `$n('inner')` looks for `<uuid>-inner`, finds nothing, and returns
`undefined`; and the second instance of your component on the page produces a
duplicate DOM id, so whichever code does find the element finds the wrong one.

The sub-id is your name, not ZK's, and it is independent of the class names on
the same element. ZK's own `signature` mold gives an element the sub-id
`canvas-bg` while putting the class `$s('canvas')` on it. Only the sub-id is a
contract with your widget's JavaScript.

# Use $n(subId) from the widget

Every widget method that touches the DOM starts from `$n()` for the root or
`$n(subId)` for a part. The lab's property hook patches just the text node
instead of re-rendering:

```javascript
		value: function () {
			var n = this.$n('inner'); // finds id="<uuid>-inner", emitted by the mold
			if (n)
				n.innerHTML = zUtl.encodeXML(this._value);
		}
```

Patching a sub-node this way leaves the rest of the widget's DOM in place: after a
value change the root element is still the same node object, and still
`document.activeElement` if it had the focus. `this.rerender()` replaces the whole
subtree instead. The lab asserts both halves on a focusable fixture — a marker
written on the root survives a `setValue()` and is gone after a `rerender()` —
and that difference is the reason to bother emitting sub-element ids in the first
place.

# A miss is cached, so never look too early

`$n(subId)` memoizes its result, including failure. A miss stores the literal
string `'n/a'` and returns `undefined` from then on. The entry survives until the
widget's node cache is cleared, which happens on detach and also on a rerender —
a rerender replaces the widget's HTML, and the old DOM going away clears the
cache with it. Calling `$n('inner')` before the mold's HTML is in the document
therefore poisons the lookup for the lifetime of that binding, and the symptom is
a widget that never updates with no error anywhere.

The practical rule: do your first `$n(subId)` call in `bind_()` or later, never
in the constructor. If you want a loud failure instead of a silent `undefined`,
`$n_(subId)` throws when the node is absent.

# A component-id selector cannot reach a sub-element

ZK extends jQuery with a `$id` selector, and it resolves a **component** id to
that widget's **root** element. It never looks inside. So `jq("$greet-inner")`
searches for a component whose id is the literal string `greet-inner` and matches
nothing at all — an easy mistake to make in a test, where it fails as "the
element does not exist" rather than as "your selector is wrong".

| Goal | Form to use |
|------|-------------|
| the widget's root element | `jq("$greet")` |
| a sub-element, from the widget | `this.$n('inner')` |
| a sub-element, from outside | `jq('#' + wgt.uuid + '-inner')` |

The lab asserts all three, positives and the negative together, so the wrong
form cannot quietly become the documented one.

# Map a sub-element back to its widget

`zk.Widget.uuid()` accepts a DOM id or a node and returns the owning widget's
uuid by truncating at the **first** hyphen. Two consequences fall out of that
single rule. A sub-id may itself contain hyphens — `tool-button-label`
round-trips correctly — and a uuid may not, which is why ZK refuses to change a
uuid once the widget is bound: the sub-nodes already carry it.

# Summary

- Write sub-elements as `id="<uuid>-<subId>"`; capture `this.uuid` once at the
  top of the mold.
- `$n(subId)` is the only supported lookup, and it patches a node in place where
  `rerender()` would replace the whole subtree.
- A missed lookup is cached as `'n/a'`, so make the first call in `bind_()` or
  later; `$n_(subId)` throws instead of returning `undefined`.
- `jq("$id")` reaches widget roots only. Address a sub-element by its real DOM
  id.
- `zk.Widget.uuid()` maps a sub-element id back to its widget by cutting at the
  first hyphen.
