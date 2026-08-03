---
title: "The Widget Package Descriptor"
---

The Widget Package Descriptor (WPD) is a file describing the information
of a package, such as its widget classes and external JavaScript files.
WPD must be named **zk.wpd** and placed in the same directory as the
widget classes. For example we would place it under **web/js/com/foo**.

Below is an example **zk.wpd** of our SimpleLabel.

```xml
<package name="com.foo" language="xul/html">
    <widget name="SimpleLabel"/>
</package>
```

The table below describes the elements used within the above XML and
their description.

| Name    | Description                                                                                                     |
|---------|-----------------------------------------------------------------------------------------------------------------|
| package | The root element denotes the package name and the language it belongs to                                        |
| widget  | The widget class name (without the package name). If the package contains multiple widgets list them one by one |

Having created the configuration the basic implementation of our
component is complete. However it will not have any interactive events.
Therefore the next logical step is to start adding events to the
component.

# Package Dependence

It is common for JavaScript packages to depend on another package. For
example, `zul.grid` depends on `zul.mesh`. This can easily be specified
by placing the package name within the `depends` attribute as follows.
Separate multiple packages with commas.

```xml
<package name="zul.grid" language="xul/html" depends="zul.mesh">
    <widget name="Column"/>
    <widget name="Columns"/>
    <widget name="Grid"/>
    <widget name="Row"/>
    <widget name="Rows"/>
    <widget name="Foot"/>
    <widget name="Footer"/>
</package>
```

# Including additional JavaScript files

If a JavaScript package has to include other JavaScript files, this can
be done easily by specifying the file with the `script` element. For
example, the following is the content of `zul.db`'s WPD:

```xml
<package name="zul.db" language="xul/html" depends="zk.fmt,zul.inp">
    <script src="index.js" sourceMap="true"/>
    <widget name="Timebox" moldOnly="true"/>
    <widget name="Calendar" moldOnly="true"/>
    <widget name="Datebox" moldOnly="true"/>
</package>
```

Two optional attributes appear above. `sourceMap="true"` allows the package to serve a
JavaScript source map alongside the bundled script. `moldOnly="true"` tells ZK not to look
for a per-widget file such as `Calendar.js`: the widget is still registered and its molds
are still served, but its class code is expected to come from the bundled script instead.
ZK's own packages use this pairing because all of their widget classes are compiled
into `index.js`.

For more information, please refer to [ZK Client-side Reference: Widget Package Descriptor]({{site.baseurl}}/zk_client_side_ref/widget_package_descriptor).
