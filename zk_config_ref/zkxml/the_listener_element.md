---
title: "The listener Element"
description: "The listener Element: It is used to specify the class name of a listener."
---

**Syntax:**

```xml
<listener>
    <listener-class>a_class_name</listener-class>
</listener>
```

`[Optional]`, and it can appear several times under the root `<zk>` element of `WEB-INF/zk.xml`.

It registers a listener class with ZK. ZK decides what the class is used for from the ZK interfaces the class implements, so one class can implement several of them. The `listener-class` element is required.

The following table lists the interfaces that ZK recognizes, and how ZK handles an instance of each one.

| Interface | How ZK handles it |
|-----------|-------------------|
| `Monitor`, `PerformanceMeter`, `ExecutionMonitor`, `DesktopRecycle` | Only one class per application. A second one is logged as an error and ignored. |
| `AggregationListener`, `URIInterceptor`, `RequestInterceptor`, `EventInterceptor`, `UiLifeCycle`, `PropertiesRenderer` | ZK creates one instance when the listener is loaded and shares it. |
| `EventThreadInit`, `EventThreadCleanup`, `EventThreadSuspend`, `EventThreadResume` | ZK stores the class and creates instances when it needs them. |
| `WebAppInit`, `WebAppCleanup`, `SessionInit`, `SessionCleanup`, `DesktopInit`, `DesktopCleanup`, `ExecutionInit`, `ExecutionCleanup` | ZK stores the class and creates instances when it needs them. |
| `Composer`, `Initiator`, `SEORenderer`, `VariableResolver` | ZK stores the class and creates instances when it needs them. |
| `NamespaceParser` | ZK stores the class and creates instances when it parses ZUML. See [Namespace Parser]({{site.baseurl}}/zuml_ref/namespaces#namespace-parser). |

A class that implements none of these interfaces is not loaded. A class that
cannot be found or created is also not loaded. In both cases ZK logs an error
that includes the location in `zk.xml`, and the application still starts.

A listener class must have a public no-argument constructor.

The following example, taken from the Developer's Reference, registers two
listeners. `UpperCaseNamespaceParser` implements `NamespaceParser` to handle
attributes in a custom namespace.

```xml
<listener>
    <listener-class>org.zkoss.reference.developer.customization.DesktopRemoveListener</listener-class>
</listener>
<listener>
    <listener-class>org.zkoss.reference.developer.uicomposing.UpperCaseNamespaceParser</listener-class>
</listener>
```

To register a listener from a JAR file, declare the element in the JAR's `config.xml`
instead. See [The listener Element in config.xml]({{site.baseurl}}/zk_config_ref/the_listener_element).
