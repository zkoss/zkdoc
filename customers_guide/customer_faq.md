---
title: "Customer FAQ"
description: "Answers for ZK customers on accessing licensed software, requesting professional support, support hours, updates, upgrades, and training."
# source: https://books.zkoss.org/wiki/Customers/FAQ (wiki rev 58103, last edited 2026-02-01); converted 2026-12-09; revised 2026-12-11
---

# Customer FAQ

This guide helps ZK customers access their licensed software, request technical support, and plan for updates and upgrades.

## Licensing & Software Access

### What is my current ZK package?

When you purchase ZK products, we provide your company's main ZK contact with a document called "Delivery", which contains details about your purchased products, editions, licensed seats, and support hours. This information is also included in your invoice.

If you are new to the team, please ask your company's main ZK contact for the Delivery document. If you are unsure about your package, email [info@zkoss.org](mailto:info@zkoss.org) with your invoice or license certificate number, and we can help you confirm the details.

### How can I access licensed software?

Your Delivery document includes instructions for accessing the licensed software. You can generally download the software manually from our website or use Maven.

When using Maven, configure both the ZK CE and EE repositories as needed, since some dependencies and add-ons are distributed separately. See the [Maven Setup Guide](/zk_installation_guide/maven_setup), including the [sample configuration for a licensed Enterprise Package](/zk_installation_guide/maven_setup#sample-of-pomxml-for-licensed-enterprise-package).

If you have questions about your software access or credentials, please contact [info@zkoss.org](mailto:info@zkoss.org).

## Technical Support

### How can I request professional support?

If your package includes Remote Support, you can request professional technical support by emailing [support@potix.com](mailto:support@potix.com). Please include your invoice or license certificate number so we can identify your package.

Each email creates a ticket in our support portal. Our support engineers will respond by email in accordance with the support terms of your package. If your issue is urgent, please indicate this in your ticket.

You can reply to the same email thread or log in to the support portal to respond to your ticket. The portal also allows you to view tickets available to your account and provide additional details, such as your ZK and browser versions.

The support portal uses a separate login system from your ZK Forum account. You can sign up with your email address or contact [info@zkoss.org](mailto:info@zkoss.org) if you need help accessing your account.

If you have multiple independent questions, please create a separate ticket for each so that we can investigate and track them individually.

### What questions can I ask support?

Our professional support team can help with technical questions, including code review, troubleshooting, performance tuning, theming, and customization.

For licensing, training, website access, or other non-technical questions, please contact [info@zkoss.org](mailto:info@zkoss.org) instead.

### How can I request an online support session?

If you would like to discuss a technical issue in an online meeting, email [support@potix.com](mailto:support@potix.com) with your invoice or license certificate number, a description of the issue, your expectations, time zone, and availability.

Because of time zone differences, we recommend requesting a meeting at least 24 business hours in advance. We normally use Zoom, but you can let us know if you prefer another meeting tool.

### How do I know how many support hours I have? What happens if I run out?

Your Delivery document and invoice specify the number of Remote Support hours included in your package. The time our support engineers spend on your requests is deducted from your available hours. The time required depends on the complexity of the issue.

Support hours are shared among your team according to your package. For example, if two developer licenses each include 10 support hours, the team has a total of 20 shared hours.

We will notify you when your remaining hours are low. You can purchase additional support hours, which are valid for one year. If you are unsure about your remaining hours or would like to purchase more, contact [info@zkoss.org](mailto:info@zkoss.org).

### Tips on requesting support

To help our support team investigate your issue efficiently, please include your ZK product, version and edition, a description of the issue, the expected behavior, relevant error messages, and a reproducible sample whenever possible.

For detailed guidance, see [How to Get Efficient Support](/zk_dev_ref/how_to_get_efficient_support).

### Can I use the ZK Forum?

Everyone is welcome to ask questions and discuss ZK-related topics on the ZK Forum. However, the forum relies on voluntary contributions from community members, so a response is not guaranteed. For urgent or important technical questions, we recommend using your professional support service if available.

Older forum threads may relate to versions of ZK that behave differently from your current version. If an existing discussion is outdated, please start a new thread with your own example and specify the ZK version you are using.

### How do I report a ZK bug?

If you believe you have identified a ZK bug, you can report it to [support@potix.com](mailto:support@potix.com), even if you do not have Remote Support hours. If you have already created an issue in the [ZK Tracker](https://tracker.zkoss.org), please include the issue number in your email so we can review and prioritize it.

When an issue is confirmed as a ZK bug, we aim to address it in an appropriate release. If you need an immediate solution, let our support engineers know so we can evaluate whether a workaround or patch is available. We may also provide a Freshly Build to help you verify a fix before an official release.

In general, confirmed ZK bug fixes delivered through regular product releases are provided at no additional charge to customers entitled to those updates. Version-specific patches, custom fixes, or extended maintenance services may be subject to additional charges.

For version maintenance and security updates, see our [Security & Support Policy](/zk_dev_ref/security_tips/security_and_support_policy).

## Releases, Updates & Maintenance

### Release Cycle

ZK's release and maintenance schedules vary depending on the lifecycle stage of each version. Please refer to our [Security & Support Policy](/zk_dev_ref/security_tips/security_and_support_policy) for details.

If your project relies on a particular feature, bug fix, or upcoming ZK release, please share your plans with us as early as possible so we can better understand your requirements and evaluate the available options.

### Freshly Builds vs. Official Releases

Freshly Builds (identified by FL in the version or file name) are automatically generated builds that may contain recent fixes. They are useful for testing and verifying fixes before an official release.

Freshly Builds have not undergone the full release testing process and are intended for development and testing only, not for production use. Use official releases for production deployments.

### Updates, Upgrades and Compatibility

We recommend using the latest available release of a supported ZK branch. Maintenance releases are generally available to licensed PE and EE customers and ZOL users according to their entitlements. We aim to maintain compatibility within the same major branch to minimize upgrade effort.

Major releases may introduce new technologies or deprecate or remove older features, so upgrading to a new major version may require additional changes. Before upgrading, review the upgrade notes in the relevant release notes. If you have questions about your upgrade path, please contact [info@zkoss.org](mailto:info@zkoss.org).

### Product Lifecycle and End of Support

ZK follows a product lifecycle policy to help customers plan their software maintenance and upgrades. We recommend staying on a supported version.

For details on supported versions, security maintenance, end-of-support dates, and extended support options, please refer to our [Security & Support Policy](/zk_dev_ref/security_tips/security_and_support_policy).

If you have specific maintenance requirements or need assistance with an older version, please contact [info@zkoss.org](mailto:info@zkoss.org).

## Training & Other Assistance

### Do you provide training?

Yes. We offer free public online training, including our [Ask The Expert program](https://www.zkoss.org/support/training#expert) and [topic-oriented training sessions](https://www.zkoss.org/support/training#topic). Everyone is welcome to attend.

If you cannot attend a session, you can register or contact us to request a recording, where available.

We also offer private training. Contact [info@zkoss.org](mailto:info@zkoss.org) with your team's background, expectations, and budget so we can discuss a customized course.

### I have more questions. Who can I contact?

For other questions, please contact [info@zkoss.org](mailto:info@zkoss.org). We will be happy to help.
