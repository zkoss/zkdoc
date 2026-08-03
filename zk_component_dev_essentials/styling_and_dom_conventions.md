---
title: "Styling and DOM Conventions"
description: "The naming rules a ZK mold follows: scoped class names from $s(), uuid-prefixed sub-element ids, and one stylesheet declared with css-uri."
---

Your component renders correctly the first time you open the page. Then a second
instance appears on the same page, an application sets its own `zclass`, or
another library's CSS reaches into your markup — and the names your mold wrote
turn out to have been guesses. Three conventions remove all three failures, and
ZK's own components follow every one of them.

A mold writes only two kinds of name: the CSS classes it puts on elements, and
the ids it puts on the sub-elements your widget will later look up. Derive both;
hard-code neither.

<pre>
  the mold pushes                     the browser receives
  ---------------                     --------------------
  this.domAttrs_()               -->  id="uuid" class="z-simplelabel"
  'id="', uuid, '-inner"'        -->  id="uuid-inner"
  this.$s('inner')               -->  class="z-simplelabel-inner"
</pre>

`uuid` above stands for the widget's uuid, which the server assigns and the
client copies into `this.uuid`. Everything else on the right is derived from it
or from the widget's `zclass`, so it stays correct when the page carries ten
instances of your component and when someone renames the class prefix at
runtime.

# The three rules

- **Derive every class name from the zclass.** Call `$s(subId)` instead of
  writing a literal, so one `setZclass()` re-skins the whole component. See
  [zclass and Scoped Class Names]({{site.baseurl}}/zk_component_dev_essentials/zclass_and_scoped_class_names).
- **Prefix every sub-element id with the uuid.** `id="<uuid>-<subId>"` is the
  only form `$n(subId)` can resolve, and the only form that stays unique across
  instances. See
  [Addressing Sub-Elements]({{site.baseurl}}/zk_component_dev_essentials/addressing_sub_elements).
- **Ship one stylesheet, declared with `<css-uri>`.** ZK folds it into the
  language's single aggregated CSS response for you. See
  [Delivering Your Component's Stylesheet]({{site.baseurl}}/zk_component_dev_essentials/delivering_your_component_stylesheet).

Before any of that, the file those names live in has a shape of its own —
covered in
[The Mold File Form]({{site.baseurl}}/zk_component_dev_essentials/the_mold_file_form).

# What this section does not cover

This section teaches the conventions you apply while writing a component. It is
not the reference for every hook `zk.Widget` exposes; for the full list of
client-side methods and language-addon elements, read
[ZK Client-side Reference]({{site.baseurl}}/zk_client_side_ref/).
