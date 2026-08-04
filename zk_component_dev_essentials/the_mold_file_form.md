---
title: "The Mold File Form"
description: "Write a ZK 10 mold as a named function expression with no trailing semicolon, keep one sub-element contract across molds, and let domAttrs_() own the root element."
---

A mold file looks like an ordinary JavaScript file and is not one. ZK inlines it
verbatim into the widget package response, on the right-hand side of an
assignment. Put a *statement* where an expression belongs and the whole package
fails to parse, which the browser reports as a syntax error nowhere near your
file.

# Write one expression, never a statement

The widget package response builds this text per widget, inlining each declared
mold file at the position marked below.

<pre>
  zkreg('com.foo.SimpleLabel');
  zk._m = {};
  zk._m['default'] = <em>the whole mold file, verbatim</em>
  ;
  zkmld(com.foo.SimpleLabel, zk._m);
</pre>

Two shapes are hard errors. A top-level `var` or `import` is a *statement*, and a
statement on the right-hand side of `=` is a syntax error — the package dies and
every widget in it stops loading. `module.exports = fn` is different: it is an
expression, so it parses, and then fails at run time with
`ReferenceError: module is not defined`, because there is no CommonJS `module` in
a browser.

Two more are conventions, not errors, and the lab follows them so your mold reads
like ZK's own. Do not end the file with `;` — the semicolon ZK appends already
terminates the assignment, and a second one merely adds an empty statement. Do not
wrap the function in parentheses; nothing needs them.

# Prefer the named function form

Write the mold as a *named* function expression. The lab's default mold is the
form to copy.

```javascript
function simpleLabel$mold$(out) {
	var uuid = this.uuid;
	out.push('<span', this.domAttrs_(), '>',
		// The sub-element id convention: "<uuid>-<subId>" is what makes
		// this.$n('inner') resolvable from the widget's JS.
		'<span id="', uuid, '-inner" class="', this.$s('inner'), '">',
		// ALWAYS encode text that came from the server. Without this a value
		// containing markup is an XSS hole.
		zUtl.encodeXML(this.getValue()),
		'</span>',
		'</span>');
}
```

The name has no meaning to ZK — nothing ever looks it up — and its only job is
to make a stack trace readable. That is still worth the six characters: 83 of
the 98 mold files in the released ZK 10.3.0.1 `zul` jar use the
`function <something>$mold$(out)` form, and not one of the 162 mold files in the
ZK 10 and zkcml source trees uses the anonymous `function (out)` form. Both counts
are a hand survey of ZK's own artifacts, re-verified on 2026-08-03; the lab's
suite cannot reach them — it observes only the lab's own molds.

The anonymous form does still work. The lab installs one at runtime and asserts
that it renders DOM identical to the named form's, down to the class attribute
and the sub-element id; the only observable difference is that the function's
`name` reads back as the empty string. An existing project full of anonymous
molds is not broken, so migrate it when you touch it rather than for its own
sake.

Note `zUtl.encodeXML(this.getValue())` in the snippet above. Text that arrived
from the server has to be encoded on its way into `out`, or a value containing
markup becomes a cross-site-scripting hole in whatever page uses your component.

# Let domAttrs_() own the root element

[zk.Widget](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html)'s
`domAttrs_()` emits the root element's attributes for you — in order: `id`,
`style`, `class`, `title`, `tabindex`, and then any extra attributes the server
set through the client attribute namespace. Each appears only when it has a
value, and each is preceded by a single space, so `'<span', this.domAttrs_(), '>'`
is already well-formed.

Do not add an `id` or a `class` of your own next to it. Writing
`out.push('<div', this.domAttrs_(), ' class="my-widget">')` produces an element
with two `class` attributes; a spec-compliant HTML parser keeps the first and
discards the second, so `my-widget` never reaches the DOM and nothing reports an
error. When the root element needs another class, override `domClass_(no)` and
append `this.$s('...')` to the inherited result — see
[zclass and Scoped Class Names]({{site.baseurl}}/zk_component_dev_essentials/zclass_and_scoped_class_names).
When you genuinely want to suppress one of the attributes, pass the exclusion
map instead: `this.domAttrs_({domClass: 1})` emits everything except `class`.

Hand-rolling the root element costs you more than the class attribute. Because
`domAttrs_()` is also what appends the server's client attributes, a mold that
writes its own `id` and `class` silently disables
[setClientAttribute](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zk/ui/AbstractComponent.html#setClientAttribute(java.lang.String,java.lang.String))
for every user of your component.

# Keep one sub-element contract across molds

Each mold lives in its own file and may render whatever structure it likes. What
the molds of one component must agree on is the set of sub-element ids, because
the widget's JavaScript is written once and cannot ask which mold ran. The lab's
second mold changes the root tag and adds a scoped class while keeping the same
`-inner` sub-id.

```javascript
function fancy$mold$(out) {
	var uuid = this.uuid;
	out.push('<div', this.domAttrs_(), '>',
		'<span id="', uuid, '-inner" class="', this.$s('inner'), ' ', this.$s('fancy'), '">',
		zUtl.encodeXML(this.getValue()),
		'</span>',
		'</div>');
}
```

With that contract in place, `this.$n('inner')` resolves under either mold, and
so does the property hook that patches the text. The lab asserts exactly that
for all three widgets on its multi-mold fixture, including one whose mold was
chosen from Java with `setMold("fancy")`.

Declaring a second mold is a
[language-addon]({{site.baseurl}}/zk_component_dev_essentials/the_language_addon)
edit; see
[Implementing Molds]({{site.baseurl}}/zk_component_dev_essentials/implementing_molds)
for the declaration and for selecting a mold at runtime.

# Summary

- ZK inlines the mold file as the right-hand side of an assignment, so the file
  must be a single expression: no trailing semicolon and no statements.
- Use the named `function name$mold$(out)` form; it matches every mold ZK ships
  and gives you a readable stack trace. The anonymous form still works.
- Let `domAttrs_()` write the root element's `id`, `class` and `style`, and add
  classes through `domClass_()` rather than a second `class` attribute.
- Encode server-supplied text with `zUtl.encodeXML()` before it reaches `out`.
- Every mold of one component emits the same sub-element ids, so the widget's
  JavaScript stays mold-agnostic.
