---
title: "Overriding bind and unbind"
---

The following diagrams outline when the
[zk.Widget#bind_()](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html)
and
[zk.Widget#unbind_()](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html)
methods are called. Firstly let’s take a look at how binding works.

![Bind](images/ZKComDevEss_bind_.png)

The
[zk.Widget#unbind_()](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html)
function is very similar. Upon detaching the widget from the DOM the
[zk.Widget#unbind_()](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html)
method is called to enable us to perform tasks such as adding and
removing listeners to avoid memory leaks. The diagram below demonstrates
this.

![Unbind](images/ZKComDevEss_unbind_.png)

Now that we have had a brief introduction of
[zk.Widget#bind_()](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html)
and
[zk.Widget#unbind_()](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html)
let’s see the methods put into action when we bind appropriate listeners
for events.
