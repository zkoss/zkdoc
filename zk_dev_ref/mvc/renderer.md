---
title: "Renderer"
description: "Renderer: A renderer is a Java class that produces child items based on a data model. It renders your data into View. There are 2 kinds of renderers:"
---

A **renderer** is a Java class that produces child items based on a data
model. It renders your data into View. There are 2 kinds of renderers:

1.  . Render child components: like
    [org.zkoss.zul.ListitemRenderer](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/ListitemRenderer.html),
    [org.zkoss.zul.RowRenderer](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/RowRenderer.html)
2.  . Render HTML snippets:
    [org.zkoss.zul.ItemRenderer](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/ItemRenderer.html).

The implementation of a renderer depends on the component. For example,
the display of [org.zkoss.zul.Listbox](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/Listbox.html) can be
customized by an implementation of
[org.zkoss.zul.ListitemRenderer](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/ListitemRenderer.html), and
[org.zkoss.zul.Grid](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/Grid.html) by
[org.zkoss.zul.RowRenderer](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/RowRenderer.html).

If you prefer to define the rendering of each item in the ZUML document,
you can use
[templates]({{site.baseurl}}/zk_dev_ref/mvc/template)
instead.

## Templates and Renderers by Component

The table lists the template page and the renderer page of each component.
The same table appears on the other page, so you can compare both approaches
from either side.

| Component | Template page | Renderer page |
|-----------|---------------|---------------|
| Listbox | [Listbox Template]({{site.baseurl}}/zk_dev_ref/mvc/listbox_template) | [Listbox Renderer]({{site.baseurl}}/zk_dev_ref/mvc/listbox_renderer) |
| Grid | [Grid Template]({{site.baseurl}}/zk_dev_ref/mvc/grid_template) | [Grid Renderer]({{site.baseurl}}/zk_dev_ref/mvc/grid_renderer) |
| Tree | [Tree Template]({{site.baseurl}}/zk_dev_ref/mvc/tree_template) | [Tree Renderer]({{site.baseurl}}/zk_dev_ref/mvc/tree_renderer) |
| Combobox | [Combobox Template]({{site.baseurl}}/zk_dev_ref/mvc/combobox_template) | [Combobox Renderer]({{site.baseurl}}/zk_dev_ref/mvc/combobox_renderer) |
| Selectbox | [Selectbox Template]({{site.baseurl}}/zk_dev_ref/mvc/selectbox_template) | [Item Renderer]({{site.baseurl}}/zk_dev_ref/mvc/item_renderer) |
| Biglistbox | [Biglistbox Template]({{site.baseurl}}/zk_dev_ref/mvc/biglistbox_template) | [Biglistbox Renderer]({{site.baseurl}}/zk_dev_ref/mvc/biglistbox_renderer) |
| Chosenbox | [Chosenbox Template]({{site.baseurl}}/zk_dev_ref/mvc/chosenbox_template) | [Item Renderer]({{site.baseurl}}/zk_dev_ref/mvc/item_renderer) |
| Tabbox | [Tabbox Template]({{site.baseurl}}/zk_dev_ref/mvc/tabbox_template) | [Tabbox Renderer]({{site.baseurl}}/zk_dev_ref/mvc/tabbox_renderer) |
| Organigram | [Organigram Template]({{site.baseurl}}/zk_dev_ref/mvc/organigram_template) | [Organigram Renderer]({{site.baseurl}}/zk_dev_ref/mvc/organigram_renderer) |
| Searchbox | [Searchbox Template]({{site.baseurl}}/zk_dev_ref/mvc/searchbox_template) | [Item Renderer]({{site.baseurl}}/zk_dev_ref/mvc/item_renderer) |

Choose a template when you want to declare how each item looks directly in the
ZUML page, without writing Java. Choose a renderer when the display logic needs
Java, such as building child components in code or returning an HTML snippet
from a class.
