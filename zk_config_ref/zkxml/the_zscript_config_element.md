---
title: "The zscript-config Element"
description: "The zscript-config Element: It is used to specify an interpreter to interpret the zscript code."
---

**Syntax:**

```xml
<zscript-config>
    <language-name>a_programming_language</language-name>
    <interpreter-class>a_class_name</interpreter-class>
</zscript-config>
```

`[Optional]`, and it can appear several times under the root `<zk>` element of `WEB-INF/zk.xml`.

It specifies an interpreter that runs [zscript](/zuml_ref/zscript) code written in
a given language. Both `language-name` and `interpreter-class` are required.

- `language-name` is the name you use in the `language` attribute of a `<zscript>` element.
  It may contain only letters, digits, and underscores, and it is case insensitive.
  ZK rejects the configuration if the name contains other characters.
- `interpreter-class` is the class that interprets the code.

The following example, taken from the ZK source Javadoc, registers an interpreter
for a language named `SuperJava`.

```xml
<zscript-config>
    <language-name>SuperJava</language-name>
    <interpreter-class>my.MySuperJavaInterpreter</interpreter-class>
</zscript-config>
```

To register an interpreter from a JAR file, declare the element in the JAR's `config.xml` instead.
See [The zscript-config Element in config.xml]({{site.baseurl}}/zk_config_ref/the_zscript_config_element).
