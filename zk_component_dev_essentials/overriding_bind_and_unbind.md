---
title: "Overriding bind and unbind"
---

The following diagrams outline when the
[zk.Widget#bind_(zk.Desktop, zk.Skipper, _global_.Array)](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html#bind_(zk.Desktop, zk.Skipper, _global_.Array))
and
[zk.Widget#unbind_(zk.Skipper, _global_.Array)](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html#unbind_(zk.Skipper, _global_.Array))
methods are called. Firstly let’s take a look at how binding works.

![Bind](images/ZKComDevEss_bind_.png)

The
[zk.Widget#unbind_(zk.Skipper, _global_.Array)](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html#unbind_(zk.Skipper, _global_.Array))
function is very similar. Upon detaching the widget from the DOM the
[zk.Widget#unbind_(zk.Skipper, _global_.Array)](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html#unbind_(zk.Skipper, _global_.Array))
method is called to enable us to perform tasks such as adding and
removing listeners to avoid memory leaks. The diagram below demonstrates
this.

![Unbind](images/ZKComDevEss_unbind_.png)

Now that we have had a brief introduction of
[zk.Widget#bind_(zk.Desktop, zk.Skipper, _global_.Array)](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html#bind_(zk.Desktop, zk.Skipper, _global_.Array))
and
[zk.Widget#unbind_(zk.Skipper, _global_.Array)](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zk.Widget.html#unbind_(zk.Skipper, _global_.Array))
let’s see the methods put into action when we bind appropriate listeners
for events.
