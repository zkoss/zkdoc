---
title: "The client-config Element"
description: "The client-config Element: It is used to customize the behavior of ZK Client Engine."
---

**Syntax:**

```xml
<client-config>
    <debug-js>true</debug-js>
</client-config>
```

`[Optional]`, and it can appear under the root `<zk>` element of `WEB-INF/zk.xml`.

It customizes the behavior of the ZK Client Engine, which runs in the browser.
Put one or more of the following child elements inside it. Each child is
optional.

| Child element | Value | Effect |
|---------------|-------|--------|
| [debug-js]({{site.baseurl}}/zk_config_ref/the_debug_js_element) | boolean | Sends unminified client JavaScript. Default is `false`. |
| [enable-source-map]({{site.baseurl}}/zk_config_ref/the_enable_source_map_element) | boolean | Enables source maps for client JavaScript. |
| [keep-across-visits]({{site.baseurl}}/zk_config_ref/the_keep_across_visits_element) | boolean | Keeps the desktop when the user revisits the page. Only `false` turns it off. |
| [processing-prompt-delay]({{site.baseurl}}/zk_config_ref/the_processing_prompt_delay_element) | positive integer (milliseconds) | Delay before the processing prompt is shown. |
| [tooltip-delay]({{site.baseurl}}/zk_config_ref/the_tooltip_delay_element) | positive integer (milliseconds) | Delay before a tooltip is shown. |
| [auto-resend-timeout]({{site.baseurl}}/zk_config_ref/the_auto_resend_timeout_element) | positive integer (milliseconds) | Timeout for the automatic resend of a request. |
| [send-client-errors]({{site.baseurl}}/zk_config_ref/the_send_client_errors_element) | boolean | Sends client-side errors to the server. Default is `false`. |
| [init-crash-script]({{site.baseurl}}/zk_config_ref/the_init_crash_script_element) | string | Script to run when the client engine fails to initialize. |
| [init-crash-timeout]({{site.baseurl}}/zk_config_ref/the_init_crash_timeout_element) | non-negative integer | Timeout used with the init crash script. |
| [enable-history-state]({{site.baseurl}}/zk_config_ref/the_enable_history_state_element) | boolean | Set to `false` to disable the ZK history API integration. Default is `true`. |
| [package]({{site.baseurl}}/zk_config_ref/the_package_element) | `package-name` element | Adds a client-side JavaScript package. See [JavaScript Packaging]({{site.baseurl}}/zk_client_side_ref/javascript_packaging). |
| data-handler | `name`, one or more `script`, optional `override` and `link` | Registers client scripts and stylesheet links under a name. |
| [error-reload]({{site.baseurl}}/zk_config_ref/the_error_reload_element) | `error-code`, `reload-uri`, optional `device-type` and `connection-type` | When the client gets the given error code, it reloads from `reload-uri`. Use `false` as the URI to disable the reload. |

The `desktop-config` element also reads the children above, for
backward compatibility with ZK 2.4.

The following example turns on unminified client JavaScript, which is useful
while you debug a client-side problem.

```xml
<client-config>
    <debug-js>true</debug-js>
</client-config>
```

To set the client engine behavior from a JAR file, declare the element in the JAR's `config.xml`
instead. See [The client-config Element in config.xml]({{site.baseurl}}/zk_config_ref/the_client_config_element).
