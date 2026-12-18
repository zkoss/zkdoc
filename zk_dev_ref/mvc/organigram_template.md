---
title: "Organigram Template"
description: "Organigram Template: Similar to Listbox, you can also define a customer rendering with a template for an organigram:"
---

To render the same data in Java, see [Organigram Renderer]({{site.baseurl}}/zk_dev_ref/mvc/organigram_renderer).

Similar to
[Listbox]({{site.baseurl}}/zk_dev_ref/mvc/listbox_template),
you can also define a customer rendering with a template for an
organigram:

```xml
    <zscript><![CDATA[
    DefaultTreeNode root = new DefaultTreeNode(null, new DefaultTreeNode[]{
        new DefaultTreeNode("Item1", new DefaultTreeNode[]{
            new DefaultTreeNode("Item2"), new DefaultTreeNode("Item3"), new DefaultTreeNode("Item4")
        })
    });
    DefaultTreeModel model = new DefaultTreeModel(root);
    model.addOpenPath(new int[]{0});
    ]]></zscript>
    <organigram model="${model}">
        <template name="model">
            <orgitem>
                <orgnode label="${each.data}"/>
            </orgitem>
        </template>
    </organigram>
```
