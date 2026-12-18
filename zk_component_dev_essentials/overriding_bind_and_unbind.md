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

This page describes the parameters of these two methods, the order in
which ZK runs their callbacks and the widget size calculation, and where
to put size-dependent initialization.

## Parameters {#parameters}

`bind_` has the following signature:

```
bind_(desktop, skipper, after, bindSelfOnly)
```

| Parameter | Meaning |
|-----------|---------|
| `desktop` | The `zk.Desktop` the DOM belongs to. If it is not given, `bind_` derives it from the parent. |
| `skipper` | A `zk.Skipper` passed by `rerender` or `replaceHTML`. It filters only the **direct children** of the widget being bound. Children that the skipper skips are not bound. The children receive no skipper, so the filter does not reach deeper levels. |
| `after` | A shared array of callbacks. Your `bind_` pushes functions onto it, and ZK runs them after the whole top-level `bind_` returns (see [Call order](#call-order)). |
| `bindSelfOnly` | When `true`, `bind_` does not bind the children. Use it only when you bind children yourself. |

`unbind_` has the following signature:

```
unbind_(skipper, after, keepRod)
```

| Parameter | Meaning |
|-----------|---------|
| `skipper` | The same filter as in `bind_`, applied to the direct children. |
| `after` | A shared array of callbacks that run after the whole top-level `unbind_` returns. |
| `keepRod` | Passed through to the ROD handling of the children. Forward it to `$unbind_` unchanged and do not depend on its effect in application code. |

The `after` array is one array for the whole subtree. ZK does not run the
callbacks for each child separately. ZK runs them only after the
top-level `bind_` or `unbind_` returns.

## Call order {#call-order}

When ZK binds a widget subtree, the order is:

```
1. bind_            (parent first, then each child; children are bound inside bind_)
2. after callbacks  (run once, after the top-level bind_ returns)
3. size calculation (beforeSize -> onFitSize -> onSize -> afterSize)
```

- Step 2 runs right after the top-level `bind_` returns. The `after` callbacks never run later than `onSize`.
- Step 3 follows when ZK replaces or redraws the widget. It does not run when a skipper is set.
- The size calculation may run later than step 2. ZK defers it while the client is processing a server response and while images are loading.

So an `after` callback can read the DOM element, but its size may not be final yet, because flex sizes (`vflex`, `hflex`) are set in step 3. Do not use `after` for code that depends on the final size.

## Unbind cleanup {#unbind-cleanup}

In `unbind_`, remove your listeners and release your third-party objects **before** you call the super method:

- The super `unbind_` clears the widget's cached DOM node and its `desktop` reference first.
- After the super call, `this.$n()` returns `undefined`.
- When a widget is removed, ZK unbinds it before it removes the DOM element. So the element still exists while your `unbind_` runs. Your cleanup code can use it, but only before the super call.

Call `this.$unbind_(skipper, after, keepRod)` last, or push cleanup onto `after` if the cleanup must run after the children are unbound.

## Size-dependent initialization {#size-dependent-initialization}

Do not measure the element in `bind_` or in an `after` callback if the result depends on `vflex`, `hflex`, or the parent size. Use one of these hooks:

- **`onSize` on the widget.** ZK calls the `onSize` method of a widget that is listening to the event. Override `onSize` and read the size there. Listen with `zWatch.listen({onSize: [wgt, fn]})` in `bind_` and remove it with `zWatch.unlisten` in `unbind_`. ZK's own flex code uses this pattern.
- **Hidden widgets.** `onSize` is delivered only to widgets that are really visible. A chart in a hidden tab gets `onSize` when it becomes visible. Initialize the chart from `onSize` (or after its first `onSize`), not from `bind_`.
- **`ResizeObserver`.** This is a browser API, not a ZK feature. ZK does not use it. Observe `this.$n()` after the element exists, and call `disconnect()` in `unbind_`. Its callbacks follow the browser, so they are not ordered against ZK's `onSize`.

## When ZK calls bind_ and unbind_ {#when-zk-calls}

| Event | bind_ | unbind_ |
|-------|-------|---------|
| Page load | Yes | No |
| Server adds a child (AU add) | Yes | No |
| Server removes a child (AU remove) | No | Yes. A client ROD child that was never rendered is not unbound |
| `invalidate()` on a host | Yes, for the new widget | Yes, for the old widget |
| `detach()` of a widget | No | Yes |
| First render of a deferred child (renderdefer or ROD) | Yes | No |
| First opening of a Client ROD tab | Yes. The tab content's `bind_` runs on the first open, not on later tab switches | No |

A ROD child that is not rendered yet gets no `bind_` call. This is why the mount and unmount code of such a child must not depend on `bind_`.

## Try it {#try-it}

The following ZUL page logs the order of `w:bind_`, an `after` callback, and an `onSize` listener. It is a self-contained test. Save it in a ZK web application and open it in a browser.

```xml
<zk xmlns:w="http://www.zkoss.org/2005/zk/client">
  <div id="probe" w:bind_='function (desktop, skipper, after) {
      console.log("1 w:bind_ start");
      this.$bind_(desktop, skipper, after);
      console.log("2 w:bind_ after super");
      after.push(function () { console.log("3 after callback"); });
      zWatch.listen({onSize: [this, function () { console.log("4 onSize"); }]});
    }' />
</zk>
```

The console shows:

```
1 w:bind_ start
2 w:bind_ after super
3 after callback
4 onSize
```

Page load can delay the size calculation (see [Call order](#call-order)). The relative order stays the same.

## Summary

- `bind_` takes `desktop`, `skipper`, `after`, and `bindSelfOnly`. `unbind_` takes `skipper`, `after`, and `keepRod`.
- ZK runs `bind_`, then the `after` callbacks, then the size calculation.
- In `unbind_`, clean up before the super call, while `this.$n()` still works.
- Put size-dependent code in `onSize`, or use `ResizeObserver`, not in `bind_` or `after`.

For a third-party JavaScript component that uses these hooks, see
[Override Widget's Default Behavior]({{site.baseurl}}/zk_client_side_ref/widget_customization#lifecycle-hooks).
