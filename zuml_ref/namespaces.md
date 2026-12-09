# Standard Namespaces

Standard namespaces are not languages. That means they are *not* used to
provide component definitions. Rather, they are used to provide special
functionality to ZUML.

> ------------------------------------------------------------------------
>
> For introduction of languages vs standard namespaces, please refer to
> [ZK Developer's > References]({{site.baseurl}}/zk_dev_ref/ui_composing/xml_namespaces).

| Namespace                                                    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|--------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [zk](/zuml_ref/zk)                                           | `Name: zk`<br/>`Namespace: `[http://www.zkoss.org/2005/zk](http://www.zkoss.org/2005/zk)<br/>`Namespace shortcut: zk`<br/>`Java: `[`org.zkoss.zk.ui.metainfo.LanguageDefinition`#ZK_NAMESPACE](https://www.zkoss.org/javadoc/latest/zk/`org/zkoss/zk/ui/metainfo/LanguageDefinition`.html#ZK_NAMESPACE)<br/><br/>It is the reserved namespace for specifying ZK specific elements and attributes, such as the zk element and the unless attribute. For more information please refer to the [ZK Namespace](/zuml_ref/zk) section.                                                                                                                                                                                                                                                                                                    |
| [native](/zuml_ref/native)                                   | `Name: native`<br/>`Namespace: `[http://www.zkoss.org/2005/zk/native](http://www.zkoss.org/2005/zk/native)<br/>`Namespace shortcut: native`<br/>`Java: `[`org.zkoss.zk.ui.metainfo.LanguageDefinition`#NATIVE_NAMESPACE](https://www.zkoss.org/javadoc/latest/zk/`org/zkoss/zk/ui/metainfo/LanguageDefinition`.html#NATIVE_NAMESPACE)<br/><br/>It is the reserved namespace for specifying native elements. A native element represents a native tag at the client. For browsers, a native element represents a HTML tag. Unlike the xhtml language, there is no component associated with, so the performance is much better but you cannot change it dynamically.<br/><br/>For more information please refer to the [Native Namespace](/zuml_ref/native) section.                                                                  |
| [annotation](/zuml_ref/annotation)                           | `Name: annotation`<br/>`Namespace: `[http://www.zkoss.org/2005/zk/annotation](http://www.zkoss.org/2005/zk/annotation)<br/>`Namespace shortcut: annotation`<br/>`Java: `[`org.zkoss.zk.ui.metainfo.LanguageDefinition`#ANNOTATION_NAMESPACE](https://www.zkoss.org/javadoc/latest/zk/`org/zkoss/zk/ui/metainfo/LanguageDefinition`.html#ANNOTATION_NAMESPACE)<br/><br/>It is the reserved namespace for specifying annotations. For more information please refer to the [annotation](/zuml_ref/annotation) section.                                                                                                                                                                                                                                                                                                                 |
| [client](/zuml_ref/client)                                   | `Name: client`<br/>`Namespace: `[http://www.zkoss.org/2005/zk/client](http://www.zkoss.org/2005/zk/client)<br/>`Namespace shortcut: client`<br/>`Java: `[`org.zkoss.zk.ui.metainfo.LanguageDefinition`#CLIENT_NAMESPACE](https://www.zkoss.org/javadoc/latest/zk/`org/zkoss/zk/ui/metainfo/LanguageDefinition`.html#CLIENT_NAMESPACE)<br/><br/>It is the reserved namespace for specifying a ZK JavaScript **widget's event listeners and attributes**. For more information please refer to the [Client Namespace](/zuml_ref/client) section.                                                                                                                                                                                                                                                                                       |
| [client attribute](/zuml_ref/client_attribute)               | `Name: client/attribute`<br/>`Namespace: `[http://www.zkoss.org/2005/zk/client/attribute](http://www.zkoss.org/2005/zk/client/attribute)<br/>`Namespace shortcut: client/attribute`<br/>`Java: `[`org.zkoss.zk.ui.metainfo.LanguageDefinition`#CLIENT_ATTRIBUTE_NAMESPACE](https://www.zkoss.org/javadoc/latest/zk/`org/zkoss/zk/ui/metainfo/LanguageDefinition`.html#CLIENT_ATTRIBUTE_NAMESPACE)<br/><br/>It is the reserved namespace for specifying client-side **DOM attributes**. Unlike the client namespace, which assigns something to widgets, the client/attribute namespace assigns to the DOM tree directly.<br/><br/>For more information please refer to the [Client Attribute Namespace](/zuml_ref/client_attribute) section.                                                                                         |
| client attribute prefix                                    | `Name: client/attribute-prefix`<br/>`Namespace: `[http://www.zkoss.org/2020/zk/client/attribute-prefix](http://www.zkoss.org/2020/zk/client/attribute-prefix)<br/>`Namespace shortcut: client/attribute-prefix`<br/>`Java: `[`org.zkoss.zk.ui.metainfo.LanguageDefinition`#CLIENT_ATTRIBUTE_PREFIX_NAMESPACE](https://www.zkoss.org/javadoc/latest/zk/`org/zkoss/zk/ui/metainfo/LanguageDefinition`.html#CLIENT_ATTRIBUTE_PREFIX_NAMESPACE)<br/><br/>It is the reserved namespace for specifying the client-side **DOM attributes** including the prefix. Unlike the client namespace, which assigns something to widgets, the client/attribute-prefix namespace assigns to the DOM tree directly.<br/><br/>For the related `client/attribute` namespace, see [Client Attribute](/zuml_ref/client_attribute). |
| [xhtml](/zuml_ref/languages)                                  | `Name: xhtml`<br/>`Namespace: `[http://www.w3.org/1999/xhtml](http://www.w3.org/1999/xhtml)<br/>`Namespace shortcut: xhtml`<br/><br/>It is the XHTML component set. For more information please refer to the [the Languages section](/zuml_ref/languages).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [zul](/zuml_ref/languages)                                   | `Name: xul/html`<br/>`Namespace: `[http://www.zkoss.org/2005/zul](http://www.zkoss.org/2005/zul)<br/>`Namespace shortcut: zul`<br/><br/>It is the ZUL component set. For more information please refer to the [the Languages section](/zuml_ref/languages).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [xml](/zuml_ref/languages)                                   | `Name: xml`<br/>`Namespace: `[http://www.zkoss.org/2007/xml](http://www.zkoss.org/2007/xml)<br/>`Namespace shortcut: xml`<br/><br/>It is the XML component set. For more information please refer to the [the Languages section](/zuml_ref/languages).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| [shadow](/zk_mvvm_ref/shadow_elements/index)                                   | `Name: shadow`<br/>`Namespace: `[http://www.zkoss.org/2015/shadow](http://www.zkoss.org/2015/shadow)<br/>`Namespace shortcut: shadow`<br/><br/>It is the reserved namespace for specifying shadow elements. For more information please refer to [Shadow Elements](/zk_mvvm_ref/shadow_elements/index).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

For more information of XHTML, ZUL and other component sets, please
refer to [ the Languages section](/zuml_ref/languages).

# Namespace Parser

{% include supported-since.html version="7.0.3" %}

By default, ZK turns an attribute with your own namespace into a plain
component property. For example, `u:value` below sets the `value`
property with the value `hello`. A
[NamespaceParser](https://www.zkoss.org/javadoc/latest/zk/org/zkoss/zk/ui/metainfo/NamespaceParser.html)
lets you decide how such an attribute is applied instead.

```xml
<window xmlns:u="http://example.com/ns/upper">
    <label u:value="hello"/>
</window>
```

Write a class that implements `NamespaceParser` and register it in
[zk.xml](/zk_config_ref/zk_xml) with a
[listener](/zk_config_ref/zkxml/the_listener_element) element.

```java
public class UpperCaseParser implements NamespaceParser {
	public boolean isMatched(String nsURI) {
		return "http://example.com/ns/upper".equals(nsURI);
	}

	public boolean parse(Attribute attr, ComponentInfo compInfo, PageDefinition pgdef) throws Exception {
		compInfo.addProperty(attr.getLocalName(), attr.getValue().toUpperCase(), null);
		return true;
	}

	public int getPriority() {
		return 0;
	}
}
```

```xml
<zk>
    <listener>
        <listener-class>com.example.ns.UpperCaseParser</listener-class>
    </listener>
</zk>
```

ZK consults the parsers for attributes in a custom namespace. Attributes
that ZK processes itself, such as the `zk` namespace's `if` and `forEach`,
are handled before any parser runs. The methods work as follows:

- `isMatched(nsURI)` returns `true` for each namespace URI the parser handles.
- `parse(attr, compInfo, pgdef)` applies the attribute to the component.
  Return `true` if the attribute is handled. Return `false` to let the next
  parser try it. If no parser handles the attribute, ZK adds it as a plain
  property.
- `getPriority()` sets the order in which parsers run. A higher value runs
  first.

ZK Binder registers its own parser, `ClientBinderCommandParser`. For event
attributes on native elements or in the client namespace, it turns
`@command(...)` and `@global-command(...)` values into client-side calls.

## Ignoring IDE Metadata Attributes

Some tools add their own attributes to a ZUL page, such as `xml:id` or
`xml:lang`. Without a parser, ZK drops the prefix and applies the attribute
as a plain property. The page then misbehaves in one of two ways:

- `<window id="win" xml:id="meta-id">` ends up with the id `meta-id`.
- `<window xml:lang="en">` fails with `PropertyNotFoundException: Method setLang not found for class org.zkoss.zul.Window`.

A parser that returns `true` without applying anything tells ZK to skip
these attributes. It matches the metadata namespace and the `xml:` namespace
`http://www.w3.org/XML/1998/namespace`:

```java
public class IgnoreForeignNamespaceParser implements NamespaceParser {
	public boolean isMatched(String nsURI) {
		return "urn:example:meta".equals(nsURI)
				|| "http://www.w3.org/XML/1998/namespace".equals(nsURI);
	}

	public boolean parse(Attribute attr, ComponentInfo compInfo, PageDefinition pgdef) {
		return true; // handled: ignore the attribute
	}

	public int getPriority() {
		return 0;
	}
}
```

Register it in zk.xml the same way as the parser above.
