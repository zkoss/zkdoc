---
title: ZK Official Themes
---

# Overview

ZK includes a default theme with the framework. Use the table to find the default for your ZK version and the add-on themes available for that release line.

| ZK version | Default theme | Add-on themes |
|---|---|---|
| ZK 11 and later | [Marble](#marble) | IceBlue, IceBlue Compact, ZK Theme Pack and ZK Theme Pack Compact (built into ZK EE) |
| ZK 10.x | IceBlue | IceBlue Compact, ZK Theme Pack, ZK Theme Pack Compact |
| ZK 8.6–9.x | IceBlue | IceBlue Compact, Sapphire, Silvertail, Atlantic, ZK Theme Pack, ZK Theme Pack Compact |
| ZK 8.5 | IceBlue | Sapphire, Silvertail, Atlantic, ZK Theme Pack |
| ZK 7.0–8.0 | Breeze | Sapphire, Silvertail, Atlantic |
| ZK 6.5 | Breeze | Sapphire, Silvertail |

# Marble

Marble is the built-in default theme starting with ZK 11. It follows Material Design 3. [Marble Theme]({{site.baseurl}}/zk_dev_ref/theming_and_styling/marble_theme) covers brand colors, the dark color scheme, compact density and utility classes. Component style variables are described in the [Customizing Marble]({{site.baseurl}}/zk_style_customization_guide/marble_theme#component-theme-variables) guide.

If you upgrade from ZK 8.5–10.x and want to keep the IceBlue appearance, add the matching theme dependency and select IceBlue in `zk.xml`. [IceBlue in ZK 11 and Later](#iceblue-in-zk-11-and-later).

# ZK Theme Pack

ZK Theme Pack is an Enterprise Edition feature offering 23 ready-to-use themes and 3 accessibility-ready themes, all based on IceBlue. Starting with ZK 11, a separate Theme Pack JAR is no longer required. For ZK 10.x and earlier, use a Theme Pack version that matches your ZK release. [Theme Pack live demo](https://www.zkoss.org/zkthemepackdemo/).

## How to Apply

Add the [dependency for your ZK version](#theme-artifact) and select a theme by name in `zk.xml`. [Installation example](#installation).

![The same screen in four Theme Pack themes on ZK 11: Olive, Ruby, Deep Sea, and WCAG Navy]({{site.baseurl}}/zk_dev_ref/images/zk11_theme_pack.png)

## Lite themes

IceBlue, Poppy, Marigold, Olive, Aurora, Lavender

![Zk85 theme lite]({{site.baseurl}}/zk_dev_ref/images/zk85_theme_lite.png)

## Dark themes

Ruby, Amber, Emerald, Aquamarine, Montana, Violet

![Zk85 theme dark]({{site.baseurl}}/zk_dev_ref/images/zk85_theme_dark.png)

## Mix-match

Cheese and Wine, Winter Spring, Blueberry and Raspberry, Macaron, Deep
Sea, Garden Salad, Zen, Mysterious Green, Cardinal, Space Black, Office
and Material

![Zk85 theme mix]({{site.baseurl}}/zk_dev_ref/images/zk85_theme_mix.png)

## Accessibility-ready themes

These themes conform to the WCAG2-compliant contrast level and focus
styles. Note that for WCAG compliance, in addition to using a WCAG
theme, you will also need to include the za11y (zk-accessibility) module
to your project. Read [Developer's Reference/Accessibility]({{site.baseurl}}/zk_dev_ref/accessibility/accessibility)
for more information.

![Wcag blue](/zk_dev_ref/images/wcag_blue.png)

<div style="clear: both">
</div>

# ZK Theme Pack Compact

ZK 8.6 introduced compact variants of the Theme Pack palettes. They retain the palette colors and use smaller fonts, padding, and margins. [ZK 8.6 compact theme introduction](https://www.zkoss.org/wiki/Small_Talks/2018/November/New_Features_of_ZK_8.6.0#Refresh_Theme_without_Code_Change_-_Compact_Theme).

# Installation

1. Add the [theme artifact](#theme-artifact) for your ZK version as a Maven dependency, or place its JAR in `WEB-INF/lib`. For ZK 10.x and earlier, the ZK Theme Pack is available from [Premium Downloads](https://www.zkoss.org/download/premium#theme) and the [licensed ZK Maven repository]({{site.baseurl}}/zk_installation_guide/maven_setup#login-authentication).
2. Set `org.zkoss.theme.preferred` in `WEB-INF/zk.xml`. This example selects Deep Sea from the Theme Pack.

```xml
<library-property>
    <name>org.zkoss.theme.preferred</name>
    <value>deepsea</value>
</library-property>
```

## Theme Artifact

**ZK 11 and later:** the Theme Pack themes are built into ZK EE (`zkmax`), and each one is IceBlue with its own palette. Add the IceBlue theme of the same ZK version. For the compact variants, add `iceblue_c`.

```xml
<dependency>
    <groupId>org.zkoss.theme</groupId>
    <artifactId>iceblue</artifactId>
    <version>${zk.version}</version>
</dependency>
```

If the required IceBlue JAR is missing, ZK logs a warning and uses the default theme. Remove any `org.zkoss.themepack` dependency when you upgrade.

**ZK 10.x and earlier:** use this dependency for the full ZK Theme Pack. For ZK 8.6.0.1 and earlier, use the `org.zkoss.theme` group ID.

```xml
<dependency>
    <groupId>org.zkoss.themepack</groupId>
    <artifactId>theme-pack</artifactId>
    <version>${zk.version}</version>
</dependency>
```

## All Theme Names of Theme Pack

1.  iceblue
2.  amber
3.  aquamarine
4.  aurora
5.  blueberryandraspberry
6.  cardinal
7.  cheeseandwine
8.  deepsea
9.  emerald
10. gardensalad
11. lavender
12. macaron
13. marigold
14. material
15. montana
16. mysteriousgreen
17. office
18. olive
19. poppy
20. ruby
21. spaceblack
22. violet
23. winterspring
24. zen
25. wcag
26. wcag_navy
27. wcag_purple

### Compact Theme Name

Append the name with **\_c** gives you the theme name of the compact
variant. For example:

iceblue ---\> **iceblue_c**

### IceBlue in ZK 11 and Later

Marble is the default theme since ZK 11, and the IceBlue theme is no longer included by default. To keep the IceBlue appearance, do both of the following:

1. Add the IceBlue theme dependency that matches your ZK version.
2. Select `iceblue` in `WEB-INF/zk.xml` with the `org.zkoss.theme.preferred` library property.

Add the dependency to your `pom.xml`:

```xml
<dependency>
    <groupId>org.zkoss.theme</groupId>
    <artifactId>iceblue</artifactId>
    <version>${zk.version}</version>
</dependency>
```

Then select the theme in `WEB-INF/zk.xml`:

```xml
<library-property>
    <name>org.zkoss.theme.preferred</name>
    <value>iceblue</value>
</library-property>
```

To use the compact variant, add the `iceblue_c` artifact and set the value to `iceblue_c`.

The IceBlue dependency also provides the FontAwesome and ZK85Icons icon fonts, which the `zul` artifact no longer includes in ZK 11. Marble does not need them.

# Switching Themes

You can include multiple themes in the same application and allow your
end-users to choose their preferred themes. For more information please
refer to [Switching Themes]({{site.baseurl}}/zk_dev_ref/theming_and_styling/switching_themes)

# Customizing a Theme

To build a custom theme based on a standard ZK theme, read [Customize a standard theme]({{site.baseurl}}/zk_dev_ref/theming_and_styling/customizing_standard_themes).

Also, reference [Theming and Styling]({{site.baseurl}}/zk_dev_ref/theming_and_styling/theming_and_styling).

# Deprecated Themes

{% include DeprecatedSince.md version="10.0.0" %}

The legacy themes use the Maven group ID `org.zkoss.theme` and the artifact IDs `breeze`, `sapphire`, `silvertail`, and `atlantic`. [Legacy theme downloads](https://github.com/zkoss/zkthemes/releases).

## Breeze, Sapphire, and Silvertail
{: #trendy-design-themes-deprecated-breeze-sapphire-silvertail}

These themes use gradients, rounded corners, and shadows. Breeze supports desktop and tablets. Sapphire and Silvertail are desktop themes. For a compact layout when upgrading an older application, see [ZK Theme Pack Compact](#zk-theme-pack-compact).

**Breeze**

![Breeze look and feel](/zk_dev_ref/images/breeze_look_and_feel.png)

**Sapphire**

![Sapphire look and feel](/zk_dev_ref/images/sapphire_look_and_feel.png)

**Silvertail**

![Silvertail look and feel](/zk_dev_ref/images/silvertail_look_and_feel.png)

## Atlantic
{: #flat-design-theme-deprecated-atlantic}

Atlantic is a blue flat-design theme for desktop and tablets.

![Atlantic look and feel](/zk_dev_ref/images/atlantic_look_and_feel.png)

### Disable the Google Font Import
{: #not-to-import-google-font}

Use the Atlantic library property to disable the Google Font import. [org.zkoss.theme.atlantic.useGoogleFont.disabled]({{site.baseurl}}/zk_config_ref/org_zkoss_theme_atlantic_usegooglefont_disabled).

# Version History

| Version     | Date         | Content |
|-------------|--------------|---------|
| 11.0.0-Beta | Dec 1, 2026  | Introduce [Marble](#marble) as the built-in default theme, with configurable brand colors, compact density, component style variables, and CSS utility classes. |
| 10.0.0      | Jan 17, 2023 | Deprecate Breeze, Sapphire, Silvertail, and Atlantic |
