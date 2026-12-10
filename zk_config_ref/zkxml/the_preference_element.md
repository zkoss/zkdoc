---
title: "The preference Element"
description: "The preference Element: It is used to specify a preference."
---

**Syntax:**

```xml
<preference>
    <name>any name</name>
    <value>any value</value>
</preference>
```

`[Optional]`, and it can appear several times under the root `<zk>` element of `WEB-INF/zk.xml`.

It stores a name-value pair in the application's configuration. A preference is
application specific, so you define the names and values yourself. Both `name`
and `value` are required. Omitting either one is a syntax error.

Your code reads a preference with `Configuration.getPreference(name, defaultValue)`.
The default value is returned when the preference is not defined.

The following example defines the application name, taken from the Developer's Reference.

```xml
<preference>
    <name>org.zkoss.zk.ui.WebApp.name</name>
    <value>developer reference</value>
</preference>
```

To define a preference from a JAR file, declare the element in the JAR's `config.xml` instead.
See [The preference Element in config.xml]({{site.baseurl}}/zk_config_ref/the_preference_element).
