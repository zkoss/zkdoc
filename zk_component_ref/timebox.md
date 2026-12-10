---
title: "Timebox"
description: "Timebox: An edit box for holding a time value. By default it works with a java.util.Date object (only the Hour and Minute parts are used)."
---

- **Demonstration:** [Date and Time](http://www.zkoss.org/zkdemo/input/date_and_time_picker)
- **Java API:** [org.zkoss.zul.Timebox](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/Timebox.html)
- **JavaScript API:** [zul.db.Timebox](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zul.db.Timebox.html)

# Employment/Purpose

An edit box for holding a time value. By default it works with a `java.util.Date` object (only the Hour and Minute parts are used). {% include supported-since.html version="9.0.0" %} ZK 9.0.0 added `LocalTime`, `LocalDateTime`, and `ZonedDateTime` support via `valueInLocalTime`, `valueInLocalDateTime`, and `valueInZonedDateTime`.

## Common Use Cases

- **Appointment scheduling** — collect a start/end time from users in a booking or calendar form.
- **Work-hour entry** — let users enter clock-in / clock-out times for timesheets.
- **Filter by time range** — pair two timeboxes ("from" / "to") with a `constraint` to restrict accepted values to a valid range.
- **Locale-aware display** — specify `format="short"` or `format="medium"` so the displayed time pattern adapts automatically to the user's locale without hard-coding a format string.

# Example

![Timebox](/zk_component_ref/images/ZKCompRef_Timebox.png)

```xml
<timebox cols="11"/>
```

{% include IntegrateMomentjs.md %}

# Accessibility

{% include supported-since.html version="9.5.0" %} <!--REQUIRED ZK EDITION: EE -->
{% include edition-availability.html edition="ee" %}

## Keyboard Support

| Key | Description |
|---|---|
| ArrowUp / ArrowDown | Increase / decrease the value. |
| ArrowLeft / ArrowRight | Move the input cursor. |

{% include ZKComponentReferenceAccessibilityNamingReference.md %}

# Properties

## ButtonVisible

**Default Value:** `true`

Controls whether the drop-down button on the right side of the input box is visible. Set to `false` to hide the button and present a plain text-input style.

```xml
<timebox buttonVisible="false"/>
```

## Constraint

You could specify what value to accept for input controls by use of the
`constraint`property. It could be `no empty`.

If you prefer to display different message to the default one, you can
append the error message to the constraint with a colon.

```xml
<timebox constraint="no empty: cannot be empty"/>
```

Notes:

- The error message, if specified, must be the last element and start
  with colon.
- To support multiple languages, you could use the 「l」 function as
  depicted in the **Internationalization** chapter.

```xml
<timebox constraint="no empty: ${c:l('err.time.required')}"/>
```

## Format

Use *a* to signify it is *am* or *pm*. The input string follows the
formatting of the
[SimpleDateFormat](http://java.sun.com/j2se/1.5.0/docs/api/java/text/SimpleDateFormat.html).

Below is an example of using *a* within the format.

```xml
<timebox cols="20" format="a hh:mm:ss"/>
```

24 hours mode:

```xml
 
<timebox cols="8" format="HH:mm:ss"/>
```

{% include supported-since.html version="5.0.7" %} In addition to specifying the format
explicitly, you could specify the styling. There are four different
types of styling: short, medium, long and full (representing the styling
of java.text.DateFormat). For example, you could specify the styling
rather than the real format as follows.

```xml
<timebox format="short"/>
<timebox format="long"/>
```

Then the real format of the timebox will be decided at run time
depending the configuration. For more information, please refer to [ZK Developer's Reference: Date and Time Formatting]({{site.baseurl}}/zk_dev_ref/internationalization/date_and_time_formatting).

## Locale

By default, the real format depends on the current locale (i.e.,
[org.zkoss.util.Locales#getCurrent()](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/util/Locales.html#getCurrent()).
However, you could specify the locale for an individual instance such
as:

```xml
<timebox format="medium" locale="de_DE"/>
<timebox format="long" locale="fr"/>
```

## Text

You should set `text` attribute after `format` attribute or ZK might not
convert the specified text well.

```xml
<timebox format="hh:mm:ss a" locale="en" text="12:00:00 AM"/>
```

- If you set `format` later than setting `text` attribute, ZK might
  probably fail to convert the text to a `Date` object according to
  default format and throw `org.zkoss.zk.ui.WrongValueException`.

# Supported Events

- Inherited Supported Events: [ FormatInputElement]({{site.baseurl}}/zk_component_ref/formatinputelement#supported-events)

# Supported Molds

Available molds of a component are defined in lang.xml embedded in
zul.jar.

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Snapshot</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>default</td>
      <td><img src="/zk_component_ref/images/Timebox_mold_default.png"/></td>
    </tr>
    <tr>
      <td>rounded</td>
      <td> {% include supported-since.html version="5.0.0" %}
        <img src="/zk_component_ref/images/Timebox_mold_rounded.png" alt="rounded mold"/>
    </td>
    </tr>
  </tbody>
</table>

These snapshots were taken with ZK 6.5 or earlier, when the rounded mold had its own look. Since ZK 7.0.0, the rounded mold renders exactly like the default mold.

# Supported Children

`*NONE`

# Inherited Functions

Please refer to [FormatInputElement]({{site.baseurl}}/zk_component_ref/formatinputelement) for inherited functions.