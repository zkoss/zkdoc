---
title: "Daterangebox"
---

- **Java API:** [org.zkoss.zkmax.zul.Daterangebox](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zkmax/zul/Daterangebox.html)
- **JavaScript API:** [zkmax.db.Daterangebox](https://www.zkoss.org/javadoc/latest/jsdoc/classes/zkmax.db.Daterangebox.html)

{% include edition-availability.html edition="ee" %}
{% include supported-since.html version="11.0.0" %}

# Employment/Purpose

`Daterangebox` lets a user enter or choose a begin and end date in one component. Its popup displays multiple calendar panels, making it suitable for travel dates, reporting periods, reservations, and date-range filters.

# Example

```xml
<daterangebox value="@bind(vm.period)"
              format="yyyy/MM/dd"
              numberOfMonths="2"
              minNights="1"
              maxNights="30"
              placeholder="Select a date range"/>
```

The `value` is an [org.zkoss.zul.DateRange](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/DateRange.html), whose begin and end values are inclusive.

# Working with Values

Use `value` to read or replace both endpoints atomically. You can also bind `beginValue` and `endValue` separately (see [Data Binding](#data-binding)).

```java
DateRange range = daterangebox.getValue();
Date begin = range.getBegin();
Date end = range.getEnd();

daterangebox.setValue(DateRange.of(begin, end));
```

Java Time variants are available for `LocalDate`, `LocalDateTime`, and `ZonedDateTime`. For example, use `getValueInLocalDate()` and `setValueInLocalDate(LocalDateRange)` when the application works with calendar dates rather than `java.util.Date`.

## Data Binding

Every value property supports two-way MVVM binding with `@bind`, `@load`, and `@save`. Pick the property that matches the type your ViewModel uses: either the whole range in one property, or the begin and end values in two separate properties.

| Type | Whole range | Begin and end separately |
|---|---|---|
| `java.util.Date` | `value` ([DateRange](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zul/DateRange.html)) | `beginValue`, `endValue` |
| `java.time.LocalDate` | `valueInLocalDate` (`LocalDateRange`) | `beginValueInLocalDate`, `endValueInLocalDate` |
| `java.time.LocalDateTime` | `valueInLocalDateTime` (`LocalDateTimeRange`) | `beginValueInLocalDateTime`, `endValueInLocalDateTime` |
| `java.time.ZonedDateTime` | `valueInZonedDateTime` (`ZonedDateTimeRange`) | `beginValueInZonedDateTime`, `endValueInZonedDateTime` |

All of them are saved to the ViewModel on `onChange`, that is, once the user commits a range, not while the range is being picked. When the begin and end values are bound separately, both are saved on the same `onChange`.

```xml
<daterangebox beginValueInLocalDate="@bind(vm.checkIn)"
              endValueInLocalDate="@bind(vm.checkOut)"/>
```

```java
public class BookingVM {
    private LocalDate checkIn = LocalDate.now();
    private LocalDate checkOut = LocalDate.now().plusDays(3);

    public LocalDate getCheckIn() { return checkIn; }
    public void setCheckIn(LocalDate checkIn) { this.checkIn = checkIn; }

    public LocalDate getCheckOut() { return checkOut; }
    public void setCheckOut(LocalDate checkOut) { this.checkOut = checkOut; }
}
```

If the ViewModel moves the whole range, bind the whole-range property (`value`, `valueInLocalDate`, `valueInLocalDateTime`, or `valueInZonedDateTime`) instead of the two separate ones. The binder sets the begin value before the end value. The begin value is checked against the old end value, so a new begin that is later than the old end is rejected with "Begin date must not be later than end date", and the begin value is not applied. The whole-range property checks both ends together, so it accepts the new range.

# Properties

## Format, Locale, and TimeZone

`format` applies the same `SimpleDateFormat` pattern to both inputs. Without an explicit pattern, the component uses a locale-sensitive medium date format. `locale` and `timeZone` control parsing and display.

When `showTime="true"`, the popup includes time selection. If the format has no time field, the effective format adds `HH:mm`. With `showTime`, the range and its times commit when the popup closes, not when the second date is picked. Close the popup, or move the focus out of it, to fire `onChange`.

## NumberOfMonths

**Default Value:** `2`

Sets the number of side-by-side calendar panels. It accepts `1` through the configured maximum, which defaults to `12`.

## AllowEmpty

**Default Value:** `both`

Controls which endpoint may be empty:

| Value | Meaning |
|---|---|
| `none` | Both endpoints are required. |
| `begin` | Only the begin endpoint may be empty. |
| `end` | Only the end endpoint may be empty. |
| `both` | Either endpoint may be empty. |

## MinNights and MaxNights

Both values default to `0`. `minNights` sets the minimum calendar-day difference; `maxNights` sets the maximum. A zero maximum means unlimited.

```xml
<daterangebox minNights="2" maxNights="14"/>
```

## Constraint

The component applies a `SimpleDateConstraint` to both endpoints. Rules such as `no past`, `no future`, `before`, `after`, and `between` work as they do for Datebox.

## Popup and Input Options

| Property | Default | Description |
|---|---:|---|
| `position` | `after_start` | Popup position relative to the input. |
| `buttonVisible` | `true` | Shows the calendar button. |
| `weekOfYear` | `false` | Shows week numbers. |
| `showTodayLink` | `false` | Shows a localized Today shortcut. |
| `open` | `false` | Opens or closes the popup programmatically. |
| `hoverPreview` | `true` | Previews a range while choosing its end. |
| `readonly` | `false` | Prevents typing; the popup can still open and a selection can still update the value. |
| `disabled` | `false` | Disables interaction. |
| `lenient` | `true` | Allows lenient parsing. |
| `strictDate` | `false` | Rejects impossible dates such as November 31. |

`separator` defaults to `~`. `placeholder` applies to both inputs; `beginPlaceholder` and `endPlaceholder` override it for one endpoint.

## InputAttributes

Sets additional attributes on both input elements, as a Map or a String of
`name=value` pairs separated by `;`. For example:

```xml
<daterangebox inputAttributes="autocorrect=off;spellcheck=false"/>
```

# Global Defaults

Set commonly used defaults with library properties:

```xml
<library-property>
    <name>org.zkoss.zul.daterangebox.numberOfMonths</name>
    <value>2</value>
</library-property>
<library-property>
    <name>org.zkoss.zul.daterangebox.numberOfMonths.max</name>
    <value>12</value>
</library-property>
<library-property>
    <name>org.zkoss.zul.daterangebox.hoverPreview</name>
    <value>true</value>
</library-property>
<library-property>
    <name>org.zkoss.zul.daterangebox.separator</name>
    <value>~</value>
</library-property>
```

`numberOfMonths.max` cannot exceed the framework's safety ceiling of `24`.

Each global default has its own page: [numberOfMonths](/zk_config_ref/org_zkoss_zul_daterangebox_numberofmonths), [numberOfMonths.max](/zk_config_ref/org_zkoss_zul_daterangebox_numberofmonths_max), [hoverPreview](/zk_config_ref/org_zkoss_zul_daterangebox_hoverpreview), and [separator](/zk_config_ref/org_zkoss_zul_daterangebox_separator).

# Supported Events

| Name | Event Type |
|---|---|
| `onChange` | **Event:** `Daterangebox.RangeChangeEvent` Fired after a committed change. Read `getRange()`, `getBegin()`, or `getEnd()`. |
| `onChanging` | **Event:** `Daterangebox.RangeChangeEvent` Fired while the user changes the range. |
| `onOpen` | **Event:** [org.zkoss.zk.ui.event.OpenEvent](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zk/ui/event/OpenEvent.html) Fired when the popup opens or closes. |
| `onError` | **Event:** [org.zkoss.zk.ui.event.ErrorEvent](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zk/ui/event/ErrorEvent.html) Fired for invalid input. |

`RangeChangeEvent` is not an `InputEvent`; do not read `event.value`. MVVM binding continues to work through the value properties listed in [Data Binding](#data-binding).

# Supported Children

`*NONE`
