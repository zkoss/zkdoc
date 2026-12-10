---
title: "The enable-history-state Element"
description: "The enable-history-state Element: It specifies whether ZK listens to the browser history (popstate) events, such as the Back and Forward buttons, and reports them to the server."
---

**Syntax:**

```xml
<client-config>
    <enable-history-state>true|false</enable-history-state>
</client-config>
```

`[Default: `true`]`
{% include supported-since.html version="8.6.1" %}

It specifies whether ZK integrates with the browser's history API. When it is
enabled (the default), ZK listens to the `popstate` event. When the user presses
the Back or Forward button, ZK sends an `onHistoryPopState` event to the server
and checks the ZK bookmark.

When it is disabled, ZK does not listen to the `popstate` event at all. No
`onHistoryPopState` event is sent to the server, and the bookmark is not
checked on Back or Forward. Use this option when your front-end code (for
example, a JavaScript router) manages the browser history itself, so that
each Back press does not make an unnecessary round trip to the server.

```xml
<client-config>
    <enable-history-state>false</enable-history-state>
</client-config>
```

**Notes:**

- The setting is sent to the browser with each page, so a change in `zk.xml`
  takes effect when the page is loaded again.
