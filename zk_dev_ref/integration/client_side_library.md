---
title: "Embedding a Client-Side Library in a ZUL Page"
description: "Embedding a Client-Side Library in a ZUL Page: mount React, Vue or another JavaScript library inside a ZK page without an iframe, and tie its lifecycle to ZK's bind_ and unbind_."
---

Sometimes a page needs a component that ZK does not provide, such as a
React chart, a Vue editor or a third-party JavaScript library. This page
shows how to host such a library inside a ZUL page, so that it shares the
page with ZK instead of running in an iframe.

# The Problem with an Iframe

An iframe is the quickest way to add a JavaScript component to a page.
However, the iframe is a separate document. Each time ZK creates the
iframe, the browser loads and executes the whole bundle of the embedded
application again. The embedded application also does not share the ZK
theme, the CSS of the page or the session cookies without extra work, and
its height needs manual tuning.

```
  Iframe                                 In-page host
  +------------------------------+       +------------------------------+
  | ZK page                      |       | ZK page                      |
  |  +------------------------+  |       |  +------------------------+  |
  |  | iframe                 |  |       |  | ZK <div> (host)        |  |
  |  |  separate document     |  |       |  |  library renders here  |  |
  |  |  bundle runs again     |  |       |  |  bundle runs once      |  |
  |  +------------------------+  |       |  +------------------------+  |
  +------------------------------+       +------------------------------+
```

The iframe creates a second document, so the bundle runs again whenever the
iframe is recreated. The in-page host keeps the library in the page that
ZK already owns, and ZK tells the host when to mount and unmount.

# How the In-Page Host Works

The approach has three parts. A ZK `<div>` provides the container and the
lifecycle. A small glue layer calls the library's `mount` and `unmount`
functions. A data channel passes parameters and events between the library
and the Java server.

```
+-----------------+   bind_ ----> MyLib.mount(el)    +-----------------+
|  ZK <div> host  | ------------------------------->  | Client library  |
|  (ZUL or Java)  |   unbind_ --> MyLib.unmount(el)  |  renders in el  |
+-----------------+ <-------------------------------  +-----------------+
        ^   |
        |   v   Clients.evalJavaScript (server -> library)
        |       wgt.fire(..., {toServer: true}) (library -> server)
+-----------------+
|  Java server    |
+-----------------+
```

ZK calls the host's `bind_` and `unbind_` methods, and the host passes the
call on to the library. The server and the library exchange data through
AU events and `evalJavaScript`. The rest of this page explains each part.

# 1. Use a ZK Div as the Mount Point

The library needs a DOM element that it can own. Use a ZK `<div>` for this
element. A ZK component receives the layout attributes, such as `hflex` and
`vflex`, and it has the lifecycle hooks that the next section relies on.

```xml
<div vflex="1" style="min-height:300px"/>
```

The library renders into the DOM element of the widget. In the widget
code, that element is `this.$n()`.

# 2. Tie the Library Lifecycle to bind_ and unbind_

ZK calls `bind_` when it attaches a widget to the page, and it calls
`unbind_` when it removes the widget from the page. These calls happen on
page load, when an AU request adds the widget, when `invalidate()` rebuilds
it, and when a tab shows its content for the first time. If the library
mounts in `bind_` and unmounts in `unbind_`, ZK decides the timing and you
do not write any timer or polling code.

Two details matter. First, the mount runs in an `after` callback that ZK
calls once it has bound the whole widget tree, so the element is in the
document when `mount` runs. Second, the DOM element still exists when
`unbind_` runs, so `unmount` can clean up the library before ZK removes the
element.

To attach this behavior to one component, add the client namespace to the
ZUL element and override `bind_` and `unbind_` with `w:bind_` and
`w:unbind_`. The original methods remain available as `this.$bind_` and
`this.$unbind_`, so the override calls them first.

```xml
<div xmlns:w="client" vflex="1"
     w:bind_="function (desktop, skipper, after) {
         this.$bind_.apply(this, arguments);
         var wgt = this;
         after.push(function () { MyLib.mount(wgt.$n(), {}); });
     }"
     w:unbind_="function (skipper, after, keepRod) {
         MyLib.unmount(this.$n());
         this.$unbind_.apply(this, arguments);
     }"/>
```

The `after` callbacks run after the widget and its children are bound, so
ZK has created the DOM. However, ZK calculates the size of the widget later,
after `bind_`. Code that depends on the size, such as an initial layout of
the library, should wait for the size. See
[Size-Dependent Initialization]({{site.baseurl}}/zk_component_dev_essentials/overriding_bind_and_unbind#size-dependent-initialization)
for the details.

## Override from Java

Java code can attach the same override to a component with
`Component.setWidgetOverride`. The script text is the same as the value of
the `w:` attribute.

```java
Div host = new Div();
host.setWidgetOverride("bind_", BIND_SCRIPT);     // same text as w:bind_
host.setWidgetOverride("unbind_", UNBIND_SCRIPT); // same text as w:unbind_
```

The examples in this section and in the per-instance example call `MyLib`
directly. They assume that the bundle is already loaded. Section 3 shows how
to load it first.

This form suits a few components. When many hosts share the same behavior,
define a widget class instead.

## Use a Reusable Widget Class in Production

A reusable widget class keeps the lifecycle code in one JavaScript file. The
ZUL page then only names the class with `w:use`. Define the class as a
subclass of the ZK `Div` widget, and override `bind_` and `unbind_` with
`this.$supers`. Declare the class in your own package with `zk.$package`, as
`myapp` below. The package name must differ from the library's global
object, such as `MyLib`. `zk.$package` tells ZK that the package is already
loaded. Without it, ZK requests a widget package with that name from the
server, and the page does not finish loading.

```js
zk.$package('myapp').LibHost = zk.$extends(zul.wgt.Div, {
    bind_: function (desktop, skipper, after) {
        this.$supers('bind_', arguments);
        var wgt = this;
        after.push(function () {
            ensureLoaded().then(function () {
                if (wgt.desktop && wgt.$n()) MyLib.mount(wgt.$n(), wgt._params || {});
            });
        });
    },
    unbind_: function (skipper, after, keepRod) {
        if (window.MyLib && this.$n()) MyLib.unmount(this.$n());
        this.$supers('unbind_', arguments);
    },
    update: function (params) {
        var wgt = this;
        wgt._params = params;                   // keep the latest values
        if (wgt.$n()) ensureLoaded().then(function () {
            if (wgt.desktop && wgt.$n()) MyLib.update(wgt.$n(), params);
        });
    }
});
```

`ensureLoaded` is defined in the next section. The `bind_` method waits for it,
so the library is never called before the bundle runs.

```xml
<div w:use="myapp.LibHost" xmlns:w="client" vflex="1"/>
```

Load the small class file with the page, for example with `<?script?>`, so
that the class exists before ZK creates the first host. The class does not
need the large library bundle. The bundle loads as described in the next
section.

# 3. Load the Library Once per Page

A client-side library is often large. Parsing and executing its bundle takes
time, so the page should run the bundle only once. Load the bundle lazily,
when the first host binds, and keep a single loading promise for the page.
Every later `mount` reuses the loaded library.

```js
var loading;
function ensureLoaded() {
    loading = loading || new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = zk.ajaxURI('/js/my-lib.js', {au: false}); // adds the context path
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
    });
    return loading;
}
```

The first `mount` waits for the promise. After the promise resolves, the
host must check that it is still bound, because ZK may have removed the host
while the bundle was loading. Mounting into a detached element leaves a
library instance that nothing unmounts.

A full page reload discards all JavaScript state, so the bundle loads
again on the next page. The load-once rule applies within one page only.

# 4. Exchange Data in Both Directions

## From the Server to the Library

Use `Clients.evalJavaScript` to call the library with new parameters. Encode
the parameters as JSON with `JSONObject.toJSONString` instead of building
the JavaScript text by hand, because raw concatenation breaks on quotes.

```java
Map<String, Object> params = new HashMap<>();
params.put("region", "North");
Clients.evalJavaScript("var w = zk.Widget.$('" + host.getUuid() + "');"
        + " if (w && w.$n()) MyLib.update(w.$n(), "
        + JSONObject.toJSONString(params) + ");");
```

The script checks for the element, because the host may not be bound yet.
Client ROD, which is on by default in ZK EE, can keep a host in a tab that
has never been opened unrendered. In that case the call does nothing, so
the host must keep the latest parameters itself, or the server must render
the host again with them. Choose one of the following options.

(a) Keep the parameters in the widget. Call a widget method with
`AuInvoke`, which runs the method on the widget even before `bind_`. The
method stores the parameters, and `bind_` mounts the library with them. The
`update` method of the class in the previous section does this.

```java
Map<String, Object> params = new HashMap<>();
params.put("region", "North");
Clients.response(new AuInvoke(host, "update", params)); // marshaled as JSON
```

(b) Set the client attribute and re-render the host. `setClientAttribute`
changes the DOM only after `invalidate()`, so the call re-renders the host
with the new value. This option costs a re-render, so use it while the host
is not shown.

```java
host.setClientAttribute("data-region", "East");
host.invalidate();
```

## From the Library to the Server

The library sends an event to the server by firing an event on the ZK
widget with the `toServer` option. The server listens to the event like any
other ZK event.

```js
wgt.fire('onRowClick', {row: row}, {toServer: true});
```

```java
host.addEventListener("onRowClick", event -> {
    Map<?, ?> data = (Map<?, ?>) event.getData();
    // handle data.get("row")
});
```

`zAu.send` with a `zk.Event` sends the same event at a lower level. Use it
only when you need to control the event object. The `fire` form covers most
cases.

# 5. Know the Pitfalls

- **A re-render loses the library state.** Calling `invalidate()`, changing
  the `src` of an `include`, or rebuilding the children of an MVVM template
  creates the DOM again. ZK runs `unbind_` and then `bind_`, so the library
  starts with a new state. The rebuild renders from the server's state, so
  keep the values that the library needs on the server, and restore the
  view state that matters from there.

- **A hidden tab can delay the mount.** With Client ROD, a host in a tab that
  has never been opened has no DOM and does not bind until the tab opens for
  the first time. Plan the first mount for that moment, and read
  [Caveats of Client Render on Demand]({{site.baseurl}}/zk_dev_ref/performance_tips/client_render_on_demand#caveats)
  before you rely on hidden hosts.

- **Sizes arrive after bind_.** Initialize size-dependent code from `onSize`
  or from a `ResizeObserver` on the host element, not directly in `bind_`.

- **Global CSS can change the ZK theme.** A stylesheet from the library may
  change the style of ZK components on the page. Scope the library CSS to
  the host element, and check the page with the theme that your application
  uses.

- **The library shares the page.** It has no isolated document, so global
  variables and event listeners on `window` are visible to all of the page.
  Use one namespace, such as `MyLib`, and remove the listeners that the
  library adds to `window` in `unmount`.

- **Leaving the page needs its own cleanup.** If the library must run code
  when the user leaves the page, register that code with `zk.beforeUnload`,
  which ZK calls when the browser is about to unload the document.

# 6. Lifecycle at a Glance

The table shows which side calls mount and unmount in each situation. The
library's mount and unmount run only when ZK calls the host's `bind_` and
`unbind_`. The data exchange in the middle does not mount or unmount the
library.

| Situation | ZK calls | Library call | Notes |
|-----------|----------|--------------|-------|
| First show (page load, host visible) | `bind_` | `mount` | ZK order: `bind_`, then the `after` callback, then `onSize`. |
| Navigation that replaces content | `unbind_` on the old host, `bind_` on the new host | `unmount` old, then `mount` new | The old DOM still exists in `unbind_`. |
| Tab switch to an open tab | none | none | ZK keeps the DOM, so the library keeps running while the tab is hidden. |
| Tab switch to a tab never opened (Client ROD) | `bind_` at the first show | `mount` at the first show | Before that, the host has no DOM. |
| Data exchange (server to library, or library to server) | none | `update` on the library, or none | Keep the parameters in the widget if the host is not bound yet. |
| Re-render (`invalidate()`, `include` source change, MVVM template rebuilt) | `unbind_`, then `bind_` | `unmount`, then `mount` | Library state is lost. The new mount reads the client attributes the server rendered with it (including ones set since the last render). |
| Full page reload | none (the page is discarded) | none; the bundle runs again | The load-once rule applies within one page only. |

# Summary

- A ZK `<div>` gives the library a mount point that ZK lays out and manages.
- Mounting in `bind_` and unmounting in `unbind_` lets ZK decide when the
  library starts and stops, on page load, navigation, tab switches and
  re-renders.
- A reusable widget class with `w:use` keeps the lifecycle code in one place.
- Load the library bundle once per page, when the first host binds.
- Send parameters with `Clients.evalJavaScript` and events with
  `fire(..., {toServer: true})`, and handle the hosts that are not bound yet.

# Next Steps

- Read [Overriding bind_ and unbind_]({{site.baseurl}}/zk_component_dev_essentials/overriding_bind_and_unbind)
  to learn the call order and the size rules in detail.
- Read [Widget Customization]({{site.baseurl}}/zk_client_side_ref/widget_customization#lifecycle-hooks)
  for the client-side lifecycle hooks.
- Read [When the iframe content is reloaded]({{site.baseurl}}/zk_component_ref/iframe#when-is-the-iframe-content-reloaded)
  if you still use an iframe and want to know when its content reloads.
- To go the other way, embedding ZK inside another application, read
  [Embedded ZK Application]({{site.baseurl}}/zk_dev_ref/integration/embedded_zk_application) and
  [Embed ZK Component in Foreign Framework]({{site.baseurl}}/zk_dev_ref/integration/embed_zk_component_in_foreign_framework).

The source of this documentation is in the
[zkdoc repository](https://github.com/zkoss/zkdoc). Report errors or
suggest improvements there.
