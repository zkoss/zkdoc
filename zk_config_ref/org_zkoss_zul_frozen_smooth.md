---
title: "org.zkoss.zul.frozen.smooth"
description: "org.zkoss.zul.frozen.smooth: Whether the frozen columns of a Grid, Listbox or Tree scroll smoothly, by pixels, or by whole columns."
---

**Property:**

`org.zkoss.zul.frozen.smooth`
{% include all-scopes-available.html %}
`Default: true`
{% include supported-since.html version="8.5.0" %}

Frozen columns of a Grid, Listbox or Tree scroll smoothly, by pixels, by default. Set this property to `false` to scroll by whole columns instead.

On mobile devices, the columns always scroll smoothly, whatever this property says.

{% include supported-since.html version="11.0.0" %} Smooth scrolling is available in every edition, so this default applies to CE, PE and EE alike. See [Smooth Scrolling]({{site.baseurl}}/zk_component_ref/frozen#smooth-scrolling) for the component.

If you prefer to configure a particular component, specify it as a custom attribute of the component or any of its ancestor components:

```xml
<grid>
  <custom-attributes org.zkoss.zul.frozen.smooth="false"/>
...
```
