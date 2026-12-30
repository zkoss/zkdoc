---
title: "org.zkoss.theme.marble.colorScheme"
description: "org.zkoss.theme.marble.colorScheme: Sets the default color scheme of the Marble theme for the whole application, light, dark or auto."
---

**Property:** org.zkoss.theme.marble.colorScheme

{% include global-scope-only.html %}
{% include supported-since.html version="11.0.0" %}

Default: `light`

Sets the default color scheme of the [Marble theme]({{site.baseurl}}/zk_dev_ref/theming_and_styling/marble_theme#dark-color-scheme) for the whole application. Allowed values (case-insensitive, surrounding spaces are ignored):

* `light`: the default scheme, whatever the operating system prefers.
* `dark`: the dark scheme.
* `auto`: follows the operating system's preference (`prefers-color-scheme`).

```xml
<library-property>
    <name>org.zkoss.theme.marble.colorScheme</name>
    <value>dark</value>
</library-property>
```

ZK renders `data-color-scheme="dark"` on the `<html>` element together with the page, so the first paint already uses the scheme (no flash). The property can also be set as a Java system property, for example `-Dorg.zkoss.theme.marble.colorScheme=dark`. An invalid value is logged as a warning and ignored.

The dark scheme needs Chrome or Edge 123+, Safari 18+, or Firefox 128+. Older browsers compute some theme colors incorrectly.

# Precedence

From the weakest to the strongest:

1. This library property
2. The choice stored in a cookie by `MarbleColorScheme.apply(...)`
3. `<?root-attributes data-color-scheme="..."?>` in the page

# Scope

This property only takes effect when the ZUL page itself renders the whole HTML document. If the ZUL page is included by another page, embedded in a JSP or another template, or uses zhtml's `<html>` as its root element, the `<html>` tag is written by you. In these cases, add the `data-color-scheme="dark"` attribute to your own `<html>` tag.

See [Dark Color Scheme]({{site.baseurl}}/zk_dev_ref/theming_and_styling/marble_theme#dark-color-scheme) for details.
