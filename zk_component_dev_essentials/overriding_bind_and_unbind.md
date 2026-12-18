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
to put size-dependent initialization. The source references point to the
ZK 10 client engine (`zk/src/main/resources/web/js/zk/widget.ts`). The
parameter names come from the ZK 10 source; see
[Differences from ZK 9.6](#differences-from-zk-96).

## Parameters {#parameters}

`bind_` has the following signature in ZK 10 (`widget.ts:3849`):

```
bind_(desktop, skipper, after, bindSelfOnly)
```

| Parameter | Meaning |
|-----------|---------|
| `desktop` | The `zk.Desktop` the DOM belongs to. If it is not given, `bind_` derives it from the parent (`widget.ts:3852`). |
| `skipper` | A `zk.Skipper` passed by `rerender` or `replaceHTML`. It filters only the **direct children** of the widget being bound. Children that the skipper skips are not bound. `bindChildren_` passes `undefined` to each child, so the skipper does not reach deeper levels (`widget.ts:3907-3909`). |
| `after` | A shared array of callbacks. Your `bind_` pushes functions onto it, and ZK runs them after the whole top-level `bind_` returns (see [Call order](#call-order)). |
| `bindSelfOnly` | When `true`, `bind_` skips binding the children (`widget.ts:3863`). Use it only when you bind children yourself. |

`unbind_` has the following signature in ZK 10 (`widget.ts:3940`):

```
unbind_(skipper, after, keepRod)
```

| Parameter | Meaning |
|-----------|---------|
| `skipper` | The same filter as in `bind_`, applied to the direct children (`widget.ts:3987-3990`). |
| `after` | A shared array of callbacks that run after the whole top-level `unbind_` returns. `unbind()` drains it (`widget.ts:3813-3816`). |
| `keepRod` | Forwarded unchanged to the ROD helper (`widget.ts:3988`, `3990`). ZK 10 passes it as the `nest` argument of `_unbindrod` (`widget.ts:3811`, `5922`), so do not rely on it in application code. Pass it on to `$unbind_` and leave it there. |

The `after` array is one array for the whole subtree. ZK does not run the
callbacks for each child separately. `bind()` drains the array only after
the top-level `bind_` returns (`widget.ts:3781-3783`).

## Call order {#call-order}

When ZK binds a widget subtree, the order is:

```
1. bind_          (parent first, then each child; children are bound inside bind_)
2. after callbacks  (run once, after the top-level bind_ returns)
3. size calculation (replaceHTML calls zUtl.fireSized, unless a skipper is set)
       beforeSize -> onFitSize -> onSize -> afterSize
```

- Step 2 is `bind()` at `widget.ts:3781-3783`. The `after` callbacks never run later than `onSize`.
- Step 3 is `replaceHTML` at `widget.ts:3251-3258`. `fireSized` runs `beforeSize`, `onFitSize`, `onSize`, and `afterSize` in that order (`utl.ts:700-706`).
- `fireSized` may run later than step 2. It is deferred while `zk.clientinfo` is set (`utl.ts:689-691`) or while images are loading (`utl.ts:693-696`).

So an `after` callback can read the DOM element, but its size may not be final yet, because flex sizes (`vflex`, `hflex`) are set in step 3. Do not use `after` for code that depends on the final size.

## Unbind cleanup {#unbind-cleanup}

In `unbind_`, remove your listeners and release your third-party objects **before** you call the super method:

- `unbind_` calls `_unbind0` as its first statement (`widget.ts:3941`). That clears the cached node and sets `this.desktop` to `undefined` (`widget.ts:5937-5942`).
- After that, `this.$n()` returns `undefined`, because `$n()` looks up the element only while `this.desktop` is set (`widget.ts:3576-3583`).
- Removal calls `child.unbind()` before `removeHTML_` (`widget.ts:3529`). So the DOM element still exists while `unbind_` runs. Your cleanup code can use it, but only before the super call.

Call `this.$unbind_(skipper, after, keepRod)` last, or push cleanup onto `after` if the cleanup must run after the children are unbound.

## Size-dependent initialization {#size-dependent-initialization}

Do not measure the element in `bind_` or in an `after` callback if the result depends on `vflex`, `hflex`, or the parent size. Use one of these hooks:

- **`onSize` on the widget.** ZK calls the `onSize` method of a widget that is listening to the event. Override `onSize` and read the size there. Listen with `zWatch.listen({onSize: [wgt, fn]})` in `bind_` and remove it with `zWatch.unlisten` in `unbind_`. ZK's own flex code uses this pattern (`widget.ts:343-345`, `375-382`).
- **Hidden widgets.** `onSize` is delivered only to widgets that are really visible (`evt.ts:341`, `evt.ts:444-449`). A chart in a hidden tab gets `onSize` when it becomes visible, because ZK calls `fireSized` on show (`widget.ts:2450-2455`). Initialize the chart from `onSize` (or after its first `onSize`), not from `bind_`.
- **`ResizeObserver`.** This is a browser API, not a ZK feature. ZK 10 core does not use it. Observe `this.$n()` after the element exists, and call `disconnect()` in `unbind_`. Its callbacks follow the browser, so they are not ordered against ZK's `onSize`.

## When ZK calls bind_ and unbind_ {#when-zk-calls}

| Event | bind_ | unbind_ | Source |
|-------|-------|---------|--------|
| Page load | Yes. The page is bound through `replaceHTML` or `bind` | No | `mount.ts:294`, `widget.ts:3251` |
| Server adds a child (AU add) | Yes, through `replaceChildHTML_` (the new child's `bind`) | No | `widget.ts:3415` (the insert path itself was not read) |
| Server removes a child (AU remove) | No | Yes, from `removeChildHTML_` through `child.unbind()`. A client ROD child that was never rendered only has `_unbindrod` run | `widget.ts:3529`, `widget.ts:2092` |
| `replaceHTML` or redraw of a widget (for example `invalidate()`) | Old widget unbound, new widget bound | Yes, for the old widget | `widget.ts:3406`, `widget.ts:3415` (the `invalidate()` mapping is INFERRED) |
| First render of a deferred child (renderdefer or ROD) | Yes, when `_doDeferRender` calls `replaceHTML` | No | `widget.ts:607-611`, `widget.ts:2908-2912` |
| First opening of a Client ROD tab | INFERRED: the tab content uses the deferred path above | No | Not verified in this run |

A ROD child that is not rendered yet gets no `bind_` call (`widget.ts:3777-3778`). This is why the mount and unmount code of such a child must not depend on `bind_`.

## Check page {#check-page}

The following ZUL page logs the order of `w:bind_`, an `after` callback, and an `onSize` listener. It is a self-contained test. Save it in any ZK 10 web application and open it in a browser.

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

Expected console output, derived from the source and **not executed**:

```
1 w:bind_ start
2 w:bind_ after super
3 after callback
4 onSize
```

Page load can delay `fireSized` (see [Call order](#call-order)). The relative order stays the same.

## Differences from ZK 9.6

The issue that prompted this page measured ZK 9.6.6 (`widget.src.js`). This page cites ZK 10 source. The following points were checked against ZK 10 only:

- The name of the third parameter of `unbind_` is `keepRod` in ZK 10. The 9.6.6 name was reported as `keepRcs`, but it was not checked against the 9.6.6 source in this review.
- ZK 10 has a fourth parameter, `bindSelfOnly`, on `bind_`. Its presence in 9.6.6 was not checked.
- The order `bind_`, then `after`, then size calculation is the behavior in ZK 10 source. The 9.6.6 behavior was not checked in this review.

## Summary

- `bind_` takes `desktop`, `skipper`, `after`, and `bindSelfOnly`. `unbind_` takes `skipper`, `after`, and `keepRod`.
- ZK runs `bind_`, then the `after` callbacks, then the size calculation.
- In `unbind_`, clean up before the super call, while `this.$n()` still works.
- Put size-dependent code in `onSize`, or use `ResizeObserver`, not in `bind_` or `after`.

For a third-party JavaScript component that uses these hooks, see
[Override Widget's Default Behavior]({{site.baseurl}}/zk_client_side_ref/widget_customization#lifecycle-hooks).
