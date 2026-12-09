---
title: "The language-config Element"
description: "The language-config Element: It specifies the additional language addons and/or definitions."
---

**Syntax:**

```xml
<language-config>
    <addon-uri>a_uri</addon-uri>
    <language-uri>a_uri</language-uri>
</language-config>
```

`[Optional]`, and it can appear several times under the root `<zk>` element of `WEB-INF/zk.xml`.

It loads additional [language addons and/or language definitions]({{site.baseurl}}/zk_client_side_ref/language_definition).
Use `addon-uri` for a language addon file, and `language-uri` for a language definition file.
You can repeat each child element.

ZK resolves each URI from the root of the Web application, so a path that starts
with `/` points into the WAR file. For example, `/WEB-INF/lang-addon.xml` loads
the file at `WEB-INF/lang-addon.xml`. ZK does not search the class path for these
files. If a file is not found, ZK logs an error and the application still starts.

The following example loads a language addon from `WEB-INF`, taken from the Developer's Reference.

```xml
<language-config>
    <addon-uri>/WEB-INF/lang-addon.xml</addon-uri>
</language-config>
```

To declare a language addon from a JAR file, use the JAR's `config.xml` instead. Those URIs
resolve from the class path. See
[The language-config Element in config.xml]({{site.baseurl}}/zk_config_ref/the_language_config_element).
