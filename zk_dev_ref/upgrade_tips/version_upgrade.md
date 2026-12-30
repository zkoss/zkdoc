# ZK Version Upgrade Guide

This page guides you through upgrading your ZK application to a newer version. It covers the upgrade process step-by-step, breaking changes by version, and a checklist to estimate your migration effort.

ZK products follow [semantic versioning](https://semver.org/), where the
three digits refer to MAJOR.MINOR.PATCH respectively. In the case where
a hotfix is required, a fourth digit is introduced. Except for major
(first digit) upgrades, compatibility is generally maintained, or a
fall-back mechanism is available.

# Upgrade References

An introductory smalltalk is published for every MAJOR and MINOR
release. For example [ New Features of ZK 9.5](/small-talk/2020/09/29/new-features-of-zk-950).
The smalltalk highlights the most important changes as well as provides
upgrade tips for upgrading to that specific version. View [all New Features articles](https://www.zkoss.org/wiki/Category:New_Features).

A detailed release note containing a list of fixed issues is available
for every new release, including hot-fixes. For example, [ZK 9.0.0 release notes](https://www.zkoss.org/product/zk/releasenote/9.0.0). The
[full release history](https://www.zkoss.org/product/zk/releasenote/)
can be found here.

An “upgrade notes” section will be included at the end of a release note
when needed. The “upgrade notes” section points out API changes or
changes that developers will most likely need to take actions
accordingly.

You can follow the same naming conventions as the examples provided
above to search for the upgrade references you are looking for.

# Breaking Changes by Version

Keep all ZK modules and the selected theme compatible with the target version. Test a representative application, including custom styling, keyboard workflows, and CSP enforcement, before rollout. Check the [release history](https://www.zkoss.org/product/zk/releasenote/) for the release notes corresponding to the exact Beta or final build being evaluated.

## Breaking Changes in ZK 5.0

1. A major architectural change was made in ZK 5, affecting theming, UI creation, and client-side rendering. Upgrading from ZK 2.x or ZK 3.x to ZK 5 requires more effort.
2. Event thread is now disabled by default. You can enable it in zk.xml if you need to use it.

**Reference:** [Release Smalltalk](/small-talk/2010/01/26/new-features-of-zk-50), [Upgrading to ZK 5](/small-talk/2010/04/28/upgrading-to-zk-5)

## Breaking Changes in ZK 6.0

1. Requires JDK 5 or higher

**Reference:** [Release Smalltalk](/small-talk/2012/02/14/new-features-of-zk-6)

## Breaking Changes in ZK 6.5

1. Introduced Mobile/Tablet support, EE edition will have a different style and behavior on a mobile device. You can turn it off in zk.xml if that's not desired.

**Reference:** [Release Smalltalk](/small-talk/2012/09/12/new-features-of-zk-65)

## Breaking Changes in ZK 7.0

1. Re-implement the theme with new client technologies including CSS3 and LESS, and the DOM structure of components changes a lot. To upgrade a custom theme for an older version, you will need to redo the style customization based on the new theme. Please refer to [Upgrade From ZK 6.5](/zk_style_customization_guide/upgrade_from_zk_6_5).
2. Drop IE6 & IE7 support.
3. Deprecate several legacy packages and methods relating to session and event-thread.

**Reference:** [Release Smalltalk](/small-talk/2013/11/26/new-features-of-zk-700), [Custom Style Upgrade Guide](/zk_style_customization_guide/upgrade_customized_style_from_other_zk_version), [Release Notes](https://www.zkoss.org/product/zk/releasenote/7.0.0)

## Breaking Changes in ZK 8.0

1. A new form binding based on proxy is introduced. If you have been using MVVM<br />org.zkoss.bind.SimpleForm,<br />org.zkoss.bind.impl.FormImpl, and<br />org.zkoss.bind.FormExt<br />you have to migrate it to the new proxy binding, or, upgrade to ZK 9.5 which supports the legacy simple form binding. In ZK 9.5 and later, org.zkoss.bind.FormExt is renamed to org.zkoss.bind.FormLegacyExt.

**Reference:** [Release Smalltalk](/small-talk/2015/10/06/new-features-of-zk-800), [ZK 8 new form binding](https://blog.zkoss.org/2015/02/03/zk8-new-form-binding-approach), [Release Notes](https://www.zkoss.org/product/zk/releasenote/8.0.0)

## Breaking Changes in ZK 8.5

1. A new and default theme Iceblue is introduced. The new theme has larger margin and padding from the previous themes. If you are not ready to use the new default theme, you can switch back to the previous themes, or, use ZK 8.6's compact theme.
2. Drop IE8 support.

**Reference:** [Release Smalltalk](/small-talk/2017/10/31/new-features-of-zk-850), [Release Notes](https://www.zkoss.org/product/zk/releasenote/8.5.0)

## Breaking Changes in ZK 8.6

1. Starting from ZK 8.6, `zkwebfragment.jar` uses the Servlet web fragment mechanism to automatically register ZK's servlets and listeners. **Prerequisite:** this only works when your `WEB-INF/web.xml` explicitly declares Servlet 3.1 or higher (i.e., `version="3.1"` or above). If your `web.xml` still uses an older schema version (e.g., `version="2.5"` or `version="3.0"`), the web fragment will not be activated, and you must register ZK's servlets and listeners manually. See [Sample of web.xml for Servlet 3.0](/zk_installation_guide/sample_of_web_xml_for_servlet_3_0) for reference.

   **Action required when upgrading to Servlet 3.1+:** if you update your `web.xml` to `version="3.1"` or above, the web fragment will take effect and ZK's servlets and listeners will be registered automatically. You must **remove** any manually registered ZK servlets and listeners from your `web.xml` to avoid duplicate registrations.

**Reference:** [Release Notes](https://www.zkoss.org/product/zk/releasenote/8.6.0)

## Breaking Changes in ZK 9.0

1. ZK 9 requires JDK 8 or later versions.
2. ZK Flex uses CSS 3 Flex instead. You can disable css flex and fall back to the previous implementation if needed.
3. Packaging change: ZK Data binding 1 is moved to "zkplus-legacy"; ZK DSP Library is moved to a new module "zweb-dsp".

**Reference:** [Release Smalltalk](/small-talk/2019/12/10/new-features-of-zk-900), [Release Notes](https://www.zkoss.org/product/zk/releasenote/9.0.0)

## Breaking Changes in ZK 9.1

1. The underlying jQuery version has been upgraded from jQuery 1.12 to jQuery 3.5. If you have custom javascript code that relies on jQuery, you may need to update accordingly.

**Reference:** [Release Notes](https://www.zkoss.org/product/zk/releasenote/9.1.0)

## Breaking Changes in ZK 9.5

1. Optional libraries(slf4j-jdk14 and closure-compiler-unshaded) are no longer provided by default. You can plugin your preferred libraries if needed.

**Reference:** [Release Smalltalk](/small-talk/2020/09/29/new-features-of-zk-950)

## Breaking Changes in ZK 9.6

1. The default desktop ID generator was replaced by a more secured one. If your tests depend on the previous generator, you can set it in system-config.
2. Deprecated the method of isEditionValid() and encodeWithZK() of org.zkoss.zk.fn.ZkFns and core.dsp.tld.
3. Since ZK 9.6, a JakartaEE-compatible package is released along with the current JavaEE-compatible package. For Jakarta EE 9 support, please use 9.6.0-jakarta version instead.
4. Since 9.6.0, the transitive dependency of jasperreports was removed in zkex. To use the jasperreport component, please add it manually.

**Reference:** [Release Smalltalk](/small-talk/2021/08/10/new-features-of-zk-960)

## Breaking Changes in ZK 10.0

1. ZK 10 requires JDK 11 or later versions.
2. Deprecate old themes: Breeze, Sapphire, Silvertail, and Atlantic
3. ZK 10 works with modern browsers; IE11 and lower IE versions are no longer supported.
4. Enable InaccessibleWidgetBlockService by default in the EE version. Note that it will block Echo Event if the component is disabled or invisible. You can configure it using the library-property org.zkoss.zkmax.au.IWBS.disable.
5. ZK's corresponding features now require Java EE 7 API level, including Servlet 3.1, Bean Validation 1.1, EL 3.0, and JSP 2.3.
6. Remove all deprecated Java APIs and the legacy module "zkplus-legacy". Reference the release smalltalk and the linter tool for upgrade guidance.
7. ZK frontend is now typescript, if you have JS-based custom client-side, you may need to double-check.
8. The `isEditionValid()` and `encodeWithZK()` functions of `org.zkoss.zk.fn.ZkFns` and their `core.dsp.tld` counterparts, deprecated in ZK 9.6, are removed.

**Reference:** [Release Smalltalk](/small-talk/2024/02/27/new-features-of-zk-1000)

## Breaking Changes in ZK 11.0

1. **Java 17 or later is required.** Update the build JDK and application-server runtime together. The standard Java EE artifacts still use `javax.servlet`. Choose the artifact line and servlet container that match your application.
2. **Marble becomes the default theme.** Review custom component styling for its Material Design 3 styles, spacing, and CSS variables. [Keep IceBlue](#keep-iceblue-in-zk-11) if your application needs it.
3. **Theme-source packaging changes.** The `zul` artifact no longer provides `~./zul/less/*`. Rebuild custom themes from the matching ZK theme template and review imports and [renamed semantic CSS variables]({{site.baseurl}}/zk_style_customization_guide/migration_guides/css_variables_10_3_to_11).
4. **Strict-dynamic CSP changes.** The default `script-src` omits `unsafe-inline` when CSP and strict-dynamic are enabled. Apply the response nonce to application-owned scripts as described in the [CSP guide]({{site.baseurl}}/zk_dev_ref/security_tips/automatic_csp_through_zk_configuration). A custom policy can override the default. Review `unsafe-eval` and inline style requirements separately.
5. **Borderlayout now extends `XulElement`** and supports inherited attributes such as `ctrlKeys`. Review custom subclasses and overrides against the [Borderlayout reference]({{site.baseurl}}/zk_component_ref/borderlayout).
6. **Icon fonts moved out of `zul`.** The FontAwesome and ZK85Icons fonts and `font-awesome.css.dsp` are no longer in the `zul` artifact. Marble uses its own icon set, so Marble needs no icon font. IceBlue users get the fonts by adding the `org.zkoss.theme:iceblue` dependency. Under Marble, a `z-icon-*` name that Marble does not provide renders as a solid square in the text color, not as a blank space. Replace such names with a name Marble provides.
7. **Marble default spacing differs.** Marble's default density is comfortable, so control heights and row spacing differ from IceBlue. To keep the previous density, adjust it with the density setting. See [Density]({{site.baseurl}}/zk_dev_ref/theming_and_styling/marble_theme#density).
8. **IceBlue mask variables changed.** In `iceblue_c`, the outer background of Grid, Listbox and Tree uses `--zk-mesh-outer-background-color`. Overriding `--zk-mask-background-color` no longer changes their background. See [Variables Without Compatibility Fallbacks]({{site.baseurl}}/zk_style_customization_guide/migration_guides/css_variables_10_3_to_11#variables-without-compatibility-fallbacks).
9. **Theme Pack and WCAG themes are now part of ZK EE (zkmax).** They are no longer released as `org.zkoss.themepack` (`theme-pack.jar` or one jar per theme). Remove those jars and dependencies. Add `org.zkoss.theme:iceblue` (and `org.zkoss.theme:iceblue_c` for the compact variants) of the same ZK version, because each Theme Pack theme is IceBlue with its own palette. Keep selecting the theme with [`org.zkoss.theme.preferred`]({{site.baseurl}}/zk_config_ref/org_zkoss_theme_preferred). If a required jar is missing, ZK logs a warning and uses the default theme.
10. **Jasperreport and jackson-databind jars are no longer in the bin-zip `lib/ext`.** If you use the Jasperreport component, add `jasperreports.jar`, `openpdf.jar`, `commons-collections4.jar` and `commons-logging.jar` yourself. If you use jackson-databind on CE or PE, add `jackson-databind.jar` yourself.

**Reference:** [Release Smalltalk](/small-talk/2026/12/01/new_features_of_zk_11_0_0_beta)

## Keep IceBlue in ZK 11

To keep IceBlue, add the IceBlue theme dependency and select it in `WEB-INF/zk.xml`. See [IceBlue in ZK 11 and Later]({{site.baseurl}}/zk_dev_ref/theming_and_styling/zk_official_themes#iceblue-in-zk-11-and-later) for the dependency, the `zk.xml` setting, and the compact variant.

[Check all security fixes in the tracker](https://tracker.zkoss.org/issues/?jql=labels_%3D_security)

# Identify Your Current ZK Edition

Before upgrading, check your `pom.xml` dependencies to identify your current ZK edition:
- **EE (Enterprise Edition)**: Depends on `zkmax`
- **PE (Professional Edition)**: Depends on `zkex`
- **CE (Community Edition)**: Depends on `zul` (without `zkex` or `zkmax`)

For a complete list of JAR files and optional dependencies for each edition, refer to the [Summary of JAR files in the Maven Setup Guide](/zk_installation_guide/maven_setup#summary-of-jar-files).

# Upgrade Process

Upgrading from ZK 5 (or later) to the latest version should be
manageable. The steps are:

Specify the version you wish to upgrade to in your maven POM file, or,
download corresponding binary files manually and put them into your
project. It is important to make sure all ZK jar files are in the same
version.

Then, fix any compilation errors and configure the required fallback
settings by referencing the [ Upgrade References](#upgrade-references).

# Assisted Migration (Structured, AI-Assisted Path)

The standard upgrade process works well for straightforward version bumps. However, if your application spans multiple major versions, has custom components, or lacks test coverage, the manual effort and risk can be significant.
ZK provides an assisted migration service built on a Memory-First approach — combining a structured knowledge base derived from 20 years of ZK development history, AI-assisted analysis, and human verification by ZK engineers. This approach has been used internally to successfully complete a multi-version upgrade (ZK 8 → ZK 10) that had been blocked for two years.

For more background on the approach, see [Turning a 2-Year Blocker into a Structured, AI-Assisted Migration](https://docs.zkoss.org/small-talk/2026/04/29/memory-first-legacy-modernization.html).
If you are interested in exploring this option for your project, contact us at info@zkoss.org for an initial assessment.

# Checklist

To estimate the upgrading effort, we suggest a checklist:

1.  Check Custom Components
      
    check if there is any
    [language-addon.xml]({{site.baseurl}}/zk_component_dev_essentials/the_language_addon)
    that might declare custom components. Since you might need to review
    it after the upgrade.
2.  Check configuration description (zk.xml)
      
    Check each property in zk.xml upon [ ZK Configuration Reference]({{site.baseurl}}/zk_config_ref/zk_xml) to see if
    there is any change in the new version.
3.  Check Custom Stye (CSS)
      
    If you customize a component's appearance with CSS, you might need
    to review it for the new version.
4.  Check Programs Using ZK JavaScript API
      
    If you customize a component with JavaScript, you might need to
    review it for the new version.
5.  Check Bug Patches
      
    Check [Bug Tracker](https://zkoss.atlassian.net/) or [release note](https://www.zkoss.org/product/zk/releasenote/) for the
    existing bug patch. If that bug is fixed in the new version, you can remove the patch.
6.  Check for Java Compiler Error
      
    Use the Java compiler to locate removed APIs in your Java files. See [Removed API](/zk_dev_ref/upgrade_tips/removed_api) for the complete list.

# Upgrading to ZK 10 - zklinter Can Find Removed Attributes

ZK 10 removes many long-deprecated APIs. Removed APIs do not only affect
Java code — they also affect ZUL files, because each component attribute
in ZUL is backed by a corresponding setter in Java. When a Java setter
is removed, the matching attribute is no longer available in ZUL.

To help you identify removed attributes in your ZUL files, ZK provides
**ZK Linter**, a static analysis tool with a set of upgrade rules for ZK 10.

## Set up ZK Linter

Follow the [zklinter starter project](https://github.com/zkoss-demo/zk-client-mvvm-linter-starter/blob/master/)
to set up ZK Linter and scan your ZUL files. Make sure you include the
ZK 10 upgrade rule in
[app.properties](https://github.com/zkoss-demo/zk-client-mvvm-linter-starter/blob/master/app.properties).

## Sample Output

If the linter finds an incompatibility, it prints a warning like:

```text
INFO: /yourpath/yourpage.zul
WARNING:    6:  6   The attribute, type, in <script> is no longer supported since ZK 10. Deprecated since 5.0.0, text/javascript is always assumed, please remove it.
```

Follow the hints to remove or replace the unsupported attribute.

## Use zklinter in a Maven Project

ZK Linter is a Gradle project. If you are using Maven, follow these steps:

1. Include the zklinter jar:

    ```xml
    <dependency>
        <groupId>org.zkoss.zk</groupId>
        <artifactId>zklinter</artifactId>
        <version>10.0.0-Eval</version>
    </dependency>
    ```

2. Add [app.properties](https://github.com/zkoss-demo/zk-client-mvvm-linter-starter/blob/master/app.properties).

3. Put the [upgrade rule classes](https://github.com/zkoss-demo/zk-client-mvvm-linter-starter/tree/master/src/main/java/org/zkoss/zklinter/upgrade/rule)
   into your project source.

4. Run zklinter with `exec-maven-plugin`:

    ```xml
    <plugin>
        <groupId>org.codehaus.mojo</groupId>
        <artifactId>exec-maven-plugin</artifactId>
        <version>3.1.1</version>
        <executions>
            <execution>
                <id>zklinter</id>
                <phase>process-resources</phase>
                <goals>
                    <goal>java</goal>
                </goals>
                <configuration>
                    <mainClass>org.zkoss.zklinter.App</mainClass>
                </configuration>
            </execution>
        </executions>
    </plugin>
    ```

Then run the Maven goal `mvn process-resources` to start scanning.
