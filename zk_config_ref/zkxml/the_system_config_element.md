---
title: "The system-config Element"
description: "The system-config Element: It is ued to customize ZK's default behavior."
---

**Syntax:**

```xml
<system-config>
</system-config>
```

`[Optional]`, and it can appear several times under the root `<zk>` element of `WEB-INF/zk.xml`.

It customizes ZK's default behavior. Put any combination of the following child
elements inside it. Each child is optional. A class name value must implement the
interface that the element name indicates.

| Child element | Value | Effect |
|---------------|-------|--------|
| [disable-event-thread]({{site.baseurl}}/zk_config_ref/the_disable_event_thread_element) | boolean | `true` disables the event processing thread. |
| [disable-zscript]({{site.baseurl}}/zk_config_ref/the_disable_zscript_element) | boolean | `true` disables ZScript. ZScript is enabled by default. |
| [max-spare-threads]({{site.baseurl}}/zk_config_ref/the_max_spare_threads_element) | integer | Maximum number of spare event threads. |
| [max-suspended-threads]({{site.baseurl}}/zk_config_ref/the_max_suspended_threads_element) | integer | Maximum number of suspended event threads. |
| [event-time-warning]({{site.baseurl}}/zk_config_ref/the_event_time_warning_element) | integer | Threshold for the warning about slow event processing. |
| [max-process-time]({{site.baseurl}}/zk_config_ref/the_max_process_time_element) | positive integer | Maximum processing time for a request. |
| [max-upload-size]({{site.baseurl}}/zk_config_ref/the_max_upload_size_element) | integer | Maximum size of an uploaded file. |
| [file-size-threshold]({{site.baseurl}}/zk_config_ref/the_file_size_threshold_element) | integer | Size above which an uploaded file is kept on disk rather than in memory. |
| [file-repository]({{site.baseurl}}/zk_config_ref/the_file_repository_element) | path | Directory for temporary uploaded files. |
| [upload-charset]({{site.baseurl}}/zk_config_ref/the_upload_charset_element) | string | Character set for uploads. |
| [response-charset]({{site.baseurl}}/zk_config_ref/the_response_charset_element) | string | Character set for responses. |
| [crawlable]({{site.baseurl}}/zk_config_ref/the_crawlable_element) | boolean | Enables SEO rendering for crawlers. Default is `false`. |
| [label-location]({{site.baseurl}}/zk_config_ref/the_label_location_element) | path | Adds a label (message) file. You can repeat it. |
| [au-decoder-class]({{site.baseurl}}/zk_config_ref/the_au_decoder_class_element) | class name | The `AuDecoder` that decodes AU requests. |
| [au-writer-class]({{site.baseurl}}/zk_config_ref/the_au_writer_class_element) | class name | The `AuWriter` that writes AU responses. |
| [cache-provider-class]({{site.baseurl}}/zk_config_ref/the_cache_provider_class_element) | class name | The `DesktopCacheProvider`. |
| [engine-class]({{site.baseurl}}/zk_config_ref/the_engine_class_element) | class name | The `UiEngine` that processes requests. |
| [failover-manager-class]({{site.baseurl}}/zk_config_ref/the_failover_manager_class_element) | class name | The `FailoverManager`. |
| [file-item-factory-class]({{site.baseurl}}/zk_config_ref/the_file_item_factory_class_element) | class name | The `DiskFileItemFactory` for uploads. |
| [id-generator-class]({{site.baseurl}}/zk_config_ref/the_id_generator_class_element) | class name | The `IdGenerator` for component IDs. |
| [session-cache-class]({{site.baseurl}}/zk_config_ref/the_session_cache_class_element) | class name | The `SessionCache`. |
| [ui-factory-class]({{site.baseurl}}/zk_config_ref/the_ui_factory_class_element) | class name | The `UiFactory`. |
| [upload-charset-finder-class]({{site.baseurl}}/zk_config_ref/the_upload_charset_finder_class_element) | class name | The `CharsetFinder` that detects the upload charset. |
| [web-app-class]({{site.baseurl}}/zk_config_ref/the_web_app_class_element) | class name | The `WebApp` implementation. |
| [web-app-factory-class]({{site.baseurl}}/zk_config_ref/the_web_app_factory_class_element) | class name | The `WebAppFactory`. |
| method-cache-class | class name | The `Cache` that caches event method lookups. |
| [csp-enabled]({{site.baseurl}}/zk_config_ref/the_csp-enabled_element) | boolean | Enables the Content Security Policy (CSP) header. Default is `false`. |
| [csp-strict-dynamic-enabled]({{site.baseurl}}/zk_config_ref/the_csp-strict-dynamic-enabled_element) | boolean | Enables `strict-dynamic` in the CSP. |
| [csp-policy]({{site.baseurl}}/zk_config_ref/the_csp-policy_element) | string | A custom CSP policy. |
| [csp-report-only]({{site.baseurl}}/zk_config_ref/the_csp-report-only_element) | boolean | Reports CSP violations without blocking them. Default is `false`. |
| [csp-report-uri]({{site.baseurl}}/zk_config_ref/the_csp-report-uri_element) | URI | The URI that receives CSP violation reports. |
| [csp-header-generator-class]({{site.baseurl}}/zk_config_ref/the_csp-header-generator-class_element) | class name | The `CspProvider` that generates the CSP header. |

The `config-parser-class` element is read only from a JAR file's
`metainfo/zk/config.xml`. ZK ignores it in `WEB-INF/zk.xml`.

The following example, taken from the Developer's Reference, adds a label file
to the application.

```xml
<system-config>
    <label-location>/WEB-INF/zk-label.properties</label-location>
</system-config>
```

To change ZK's defaults from a JAR file, declare the element in the JAR's `config.xml` instead. See
[The system-config Element in config.xml]({{site.baseurl}}/zk_config_ref/the_system_config_element).
