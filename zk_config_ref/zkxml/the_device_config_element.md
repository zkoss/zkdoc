---
title: "The device-config Element"
description: "The device-config Element: It is used to specify a device, or customizes an existent device."
---

**Syntax:**

```xml
<device-config>
    <device-type>a_device_type</device-type>
</device-config>
```

`[Optional]`, and it can appear several times under the root `<zk>` element of `WEB-INF/zk.xml`.

It specifies a device type, or customizes a device type that already exists.
The `device-type` element is required. Every other child element is optional.

| Child element | Value | Effect |
|---------------|-------|--------|
| [device-type]({{site.baseurl}}/zk_config_ref/the_device_type_element) | string | The device type to specify or customize. Required. |
| [device-class]({{site.baseurl}}/zk_config_ref/the_device_class_element) | class name | The `Device` class for this device type. |
| [unavailable-message]({{site.baseurl}}/zk_config_ref/the_unavailable_message_element) | string | The message shown when the device is not available. |
| [server-push-class]({{site.baseurl}}/zk_config_ref/the_server_push_class_element) | class name | The server push class for this device type. |
| [embed]({{site.baseurl}}/zk_config_ref/the_embed_element) | string | Content embedded for this device type. You can repeat it. |
| timeout-uri | URI | The URI that ZK redirects to when the session times out for this device type. |
| timeout-message | string | The message shown when the session times out for this device type. |
| automatic-timeout | boolean | Set to `false` to turn off automatic timeout handling for this device type. |

The `timeout-uri`, `timeout-message`, and `automatic-timeout` children apply
only when the element is declared in `WEB-INF/zk.xml`. ZK ignores them in a
JAR file's `config.xml`.

The following example declares a custom device type with its device class, an
unavailable message, and a server push class. `MyDevice` extends `AjaxDevice`,
and `MyServerPush` extends `PollingServerPush`.

```xml
<device-config>
    <device-type>superajax</device-type>
    <device-class>org.zkoss.reference.developer.config.MyDevice</device-class>
    <unavailable-message>error message</unavailable-message>
    <server-push-class>org.zkoss.reference.developer.config.MyServerPush</server-push-class>
</device-config>
```

To declare a device from a JAR file, use the JAR's `config.xml` instead. See
[The device-config Element in config.xml]({{site.baseurl}}/zk_config_ref/the_device_config_element).
