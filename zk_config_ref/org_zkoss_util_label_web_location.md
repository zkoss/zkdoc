---
title: "org.zkoss.util.label.web.location"
description: "org.zkoss.util.label.web.location: It specifies which properties file for the internationalization labels are named and located."
---

**Property:**

`org.zkoss.util.label.web.location`
{% include global-scope-only.html %}

Default: `/WEB-INF/zk-label.properties`  
{% include supported-since.html version="3.6.2" %}

It specifies which properties file for [the internationalization labels]({{site.baseurl}}/zk_dev_ref/internationalization/labels)
are named and located.

For 5.0.7 and later, it is suggested to use [the label-location element]({{site.baseurl}}/zk_config_ref/the_label_location_element)
instead, since it allows users to specify multiple properties files. In
addition, the lable-location element has higher priority.

{% include supported-since.html version="11.0.0" %}

The value can also start with `~./` to load the file from the classpath's `/web` directory, as described in [the label-location element]({{site.baseurl}}/zk_config_ref/the_label_location_element#classpath-label-resources):

```xml
<library-property>
    <name>org.zkoss.util.label.web.location</name>
    <value>~./labels/messages.properties</value>
</library-property>
```

Files under `/web` are public web resources, so keep confidential labels under `/WEB-INF`.
