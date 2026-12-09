---
title: "The listener Element"
description: "The listener Element: It is used to specify the class name of a listener."
---

**Syntax:**

```xml
<listener>  
    <listener-class>a_class_name</listener-class>  
</listener>
```

It is used to specify the class name of a listener. The use is the same
as [zk.xml's listener element]({{site.baseurl}}/zk_config_ref/zkxml/the_listener_element),
except it is specified in a JAR file's `config.xml` rather than
`WEB-INF/zk.xml`.

A listener class can also implement
[NamespaceParser]({{site.baseurl}}/zuml_ref/namespaces#namespace-parser)
to handle attributes in a custom XML namespace.
