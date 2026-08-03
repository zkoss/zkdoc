---
title: "org.zkoss.zul.grid.autoSort"
description: "org.zkoss.zul.grid.autoSort: Specifies whether to sort the model when the following cases:"
---

**Property:**

`org.zkoss.zul.grid.autoSort`

{% include all-scopes-available.html %}
Default: `false`  
{% include supported-since.html version="5.0.7" %}

Specifies whether to sort the model when the following cases:

- [org.zkoss.zul.Grid#setModel(ListModel)](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/Grid.html)is
  called and
  [org.zkoss.zul.Column#setSortDirection(String)](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/Column.html#setSortDirection(java.lang.String))
  is set.
- [org.zkoss.zul.Column#setSortDirection(String)](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/Column.html#setSortDirection(java.lang.String))
  is called.
- Model receives `org.zkoss.zul.event.ListDataEvent`and
  [org.zkoss.zul.Column#setSortDirection(String)](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/Column.html#setSortDirection(java.lang.String))
  is set.

If you want to ignore sort when receiving
`org.zkoss.zul.event.ListDataEvent`, you can specify
the value to be **ignore.change**.

If you prefer to configure a particular component, you could specify it
as the custom attribute of the component or any of its ancestor
components.

```xml
<grid>
  <custom-attributes org.zkoss.zul.grid.autoSort="true"/>
...
```

# Version History

| Version | Date       | Content                                       |
|---------|------------|-----------------------------------------------|
| 5.0.7   | April 2011 | Grid shall sort model based on current state. |