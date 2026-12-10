---
title: "Request headers and CSRF tokens"
description: "Request headers and CSRF tokens: Prior to ZK 10.2.0, developers using Spring Security with ZK faced a security limitation."
---

# The Problem: CSRF Protection and ZK Requests

Prior to ZK 10.2.0, developers using Spring Security with ZK faced a security limitation. Spring Security's CSRF protection requires special tokens in request headers to prevent Cross-Site Request Forgery attacks. However, ZK's asynchronous update (AU) requests—which handle all user interactions with components—did not support adding custom headers. This forced developers to disable Spring Security's CSRF protection entirely. Although [ZK has built-in CSRF token](/zk_dev_ref/security_tips/cross_site_request_forgery), but an application might contain non-zul pages that need spring security CSRF protection.

Starting with ZK 10.2.0, this limitation is eliminated. You can now add CSRF tokens directly to ZK AU requests through the client-side `getExtraHeaders()` function, enabling full Spring Security CSRF protection without compromise.

# ZK Client-side header override
{% include supported-since.html version="10.2.0" %}
Starting with ZK 10.2.0, ZK request headers can be modified directly from client-side by overriding the zAu.getExtraHeaders function. This allows most Spring Security CSRF setups to work seamlessly with ZK by attaching the required CSRF token to every AU request.

```javascript
<script><![CDATA[
/* using zk.augment */
/* chainable, since each override or augment will retrieve the original, or the previous modification if any exists */
zk.afterLoad(function () {
    const {getExtraHeaders} = zk.augment(zAu, {
        getExtraHeaders() {
            const extraHeaders = getExtraHeaders(); //obtain headers map from the original function
            extraHeaders['myKey'] = 'myFirstValue'; //add or replace the header for a given key
            return extraHeaders; //return the modified map
        }
    });
});
/* Using zk.override */
zk.afterLoad(function () {
    var _XzAu = {};
    zk.override(zAu, _XzAu, {
        getExtraHeaders: function() {
            const extraHeaders = _XzAu.getExtraHeaders.apply(this, arguments); //obtain headers map from the original function
            extraHeaders['myKey'] = 'mySecondValue'; //add or replace the header for a given key
            extraHeaders['myOtherKey'] = 'myThirdValue'; //add or replace the header for a given key
            return extraHeaders; //return the modified map
        }
    });
});
]]></script>
```

In the next sections, we explore two advanced use cases showing how this approach works with different Spring Security CSRF token setups.

## Case study: Spring-Security 6 BREACH changes to token handling

An important change was made in [Spring-security 6 in regarding to token handling](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html#csrf-token-request-handler-breach).

```BREACH protection is provided by encoding randomness into the CSRF token value to ensure the returned CsrfToken changes on every request. When the token is later resolved as a header value or request parameter, it is decoded to obtain the raw token which is then compared to the persisted CsrfToken.```

To support this, we can use the approach described in [the multi-page application section](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html#csrf-integration-javascript-mpa) of the Spring-security CSRF documentation.

### sample deployement

You can apply this solution by copying the following into your application:
* [initiator class](https://github.com/zkoss/zkspringboot/blob/master/zkspringboot-demos/zkspringboot-security-demo/src/main/java/org/zkoss/zkspringboot/security/SpringSecurityCsrfInitiator.java)
* [header override javascript](https://github.com/zkoss/zkspringboot/blob/master/zkspringboot-demos/zkspringboot-security-demo/src/main/resources/web/static/js/csrf-header-override.js)

and activate it with a listener element in zk.xml and by configuring spring security using http.csrf (see below)

### implementation details

Using ZK's initiator pattern, we can create the the meta tags when a page is initialized, and add them to the page response using org.zkoss.zk.ui.sys.PageCtrl.addAfterHeadTags(String). This allow us to create arbitrary text content to be added to the header after the ZK scripts.
```java
//creates meta with the token info which can be read by the JS override
String metas = "<meta name='_csrf' content='"+tokenSupplier.getToken()+"' />"
            + "<meta name='_csrf_header' content='"+tokenSupplier.getHeaderName()+"' />";
((PageCtrl) page).addAfterHeadTags(metas);

```
We can also load the JS file containing the getExtraHeaders override in the initiator, to be added as a child of the first root element of the page:

```java
Script jsScript = new Script();
jsScript.setSrc("~./static/js/csrf-header-override.js"); //replace with location of your js script
page.getFirstRoot().appendChild(jsScript);

```
[Initiator class source file](https://github.com/zkoss/zkspringboot/blob/master/zkspringboot-demos/zkspringboot-security-demo/src/main/java/org/zkoss/zkspringboot/security/SpringSecurityCsrfInitiator.java)

In javascript, we retrieve the values provided in the meta elements declared above, and add them to the ZK headers:
```javascript
var token = $("meta[name='_csrf']").attr("content");
var header = $("meta[name='_csrf_header']").attr("content");
extraHeaders[header] = token; //add or replace the header for a given key

```
[JS override source file](https://github.com/zkoss/zkspringboot/blob/master/zkspringboot-demos/zkspringboot-security-demo/src/main/resources/web/static/js/csrf-header-override.js)

The initiator is activated in zk.xml using a listener element
```xml
<listener>
    <listener-class>org.zkoss.zkspringboot.security.SpringSecurityCsrfInitiator</listener-class>
</listener>

```
[zk.xml source file](https://github.com/zkoss/zkspringboot/blob/master/zkspringboot-demos/zkspringboot-security-demo/src/main/resources/metainfo/zk/zk.xml)

With these changes, we can switch from disabling spring CSRF to enabling with a configuration matching the application's needs.
```java
//before applying extra headers:
//    you need to disable spring CSRF to make ZK AU pass security filter
//    ZK already sends an AJAX request with a built-in CSRF token,
//    please refer to https://www.zkoss.org/wiki/ZK%20Developer's%20Reference/Security%20Tips/Cross-site%20Request%20Forgery
//    https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html#disable-csrf
//    http.csrf(httpSecurityCsrfConfigurer -> httpSecurityCsrfConfigurer.disable());
//after applying extra headers:
//    Enable CSRF protection in spring security, using the initiator
//    /zkspringboot-security-demo/src/main/java/org/zkoss/zkspringboot/security/SpringSecurityCsrfInitiator.java
//    to include the header and values to ZK's requests after page load
http.csrf(csrf -> csrf.csrfTokenRepository
        (CookieCsrfTokenRepository.withHttpOnlyFalse())
);

```
[web security configuration source file](https://github.com/zkoss/zkspringboot/blob/master/zkspringboot-demos/zkspringboot-security-demo/src/main/java/org/zkoss/zkspringboot/security/WebSecurityConfig.java)

## Case study: CSRF token from an external provider (Spring)

Adding a header to traffic between a page and a server is common requirement of CSRF configuration. 

Using Spring-Security, the X-CSRF-TOKEN header can be added to a request to protect against CSRF attacks.

In a ZK page, user actions [may trigger zkau requests](/zk_dev_ref/overture/architecture_overview#execution-flow-of-serving-an-ajax-request), which carry commands to the server and receive page updates in response. 

If the ZK page was opened in a Spring context, for example in an iframe located in a spring-security protected page, the outer page may need to transmit the X-CSRF-TOKEN value to the ZK client, which can then add it as a header in communications to the server.

The outer page needs to know when the ZK content is initialized inside of the iframe, then it needs to send the header value to be used for this page. From the ZK client's side, it needs to first finish initializing, then request the header value from the outer page. Once it receives the header value, it needs to add it to subsequent zkau requests.

## Communication Flow

Here's how the CSRF token is passed from the outer page to the ZK iframe:

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                    │
│  Outer Page (Spring Security protected)     Inner Page (ZK iframe)                 │
│  ════════════════════════════════════════   ═════════════════════════════          │
│                                                                                    │
│                                             1. ZK page loads in iframe             │
│                                             │  postMessage("csrfTokenValueRequest")│
│                                             ├─────────────────────────────────>    │
│                                             │                                      │
│  2. Outer page receives request             │                                      │
│     postMessage("csrfTokenValue")           │                                      │
│     ├─────────────────────────────────────<┤                                       │
│     │                                       │                                      │
│     │                                       3. ZK page receives token              │
│     │                                       │  Configures getExtraHeaders()        │
│     │                                       │  to include X-CSRF-TOKEN             │
│     │                                       │                                      │
│     │                                       4. ZK sends AU request                 │
│     │                                       │  with X-CSRF-TOKEN header            │
│     │                                       ├──────────────────────────────────>   │
│     │                                       │        Spring Server                 │
│     │                                       │                                      │
│     │                                       5. Server validates token              │
│     │                                       │  and processes request               │
│     │                                       │<──────────────────────────────────   ┤
│     │                                       │                                      │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘

```

## Implementation Steps

* ZK client initialization and header request to the outer page:

This can be done from a js script loaded in the page’s header:

```javascript
//sends immediately while processing headers
if(window.parent != null){ //looks for a parent page (the host of the iframe)
	console.log("processing document header scripts, sending event to parent window");
	window.parent.postMessage("csrfTokenValueRequest","http://localhost:8080");//notify the parent window to send the CSRF token, if a parent window exists
}

```

* In the outer page, we would have previously set a listener on the window during page initialization to receive notifications from postMessage:

```javascript
<script>
window.addEventListener("message", (event) => {
if ((event.origin !== "http://localhost:8080") || (event.data !== "csrfTokenValueRequest")) return;//only accept messages from specified inner page
    console.log("received inner page event");
    document.getElementById('myIframe').contentWindow.postMessage("csrfTokenValue","http://localhost:8080");//sends the value to the inner page
});
</script>

```

* In turn this new invocation of postMessage is listened to from the ZK page:

```javascript
window.addEventListener(
  "message",
  (event) => {
	console.log("received csrf token from parent, preparing zk afterload");
    if (event.origin !== "http://localhost:8080") return;//only accept messages from specified outer page
	zk.afterLoad(function () {
		const {getExtraHeaders} = zk.augment(zAu, {
			getExtraHeaders() {
				const extraHeaders = getExtraHeaders(); //obtain headers map from the original function
				extraHeaders['X-CSRF-TOKEN'] = event.data; //add or replace the header for a given key
				return extraHeaders; //return the modified map
			}
		});
	});
  },
  false,
);

```

This adds the 'X-CSRF-TOKEN' header to the zkau requests.

Note: Spring-security CSRF configuration details should be set according to the current Spring-Security documentation and are not the topic of this article. Please refer primarily to spring-security documentation to its specific settings and patterns. 
