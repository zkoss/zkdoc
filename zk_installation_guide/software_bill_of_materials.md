---
title: "Software Bill of Materials"
---

{% include supported-since.html version="11.0.0" %}

# Overview

Starting with ZK 11, each new ZK version has a Software Bill of Materials (SBOM). The SBOM provides a machine-readable inventory of the libraries included in a release, helping security and compliance teams audit dependencies and meet supply-chain requirements such as the EU Cyber Resilience Act.

ZK generates SBOMs as CycloneDX 1.6 JSON documents. Test-only dependencies are excluded because they are not shipped as part of the runtime product.

# Edition Scope

The generated SBOM matches the corresponding distribution scope:

| Distribution | Scope |
|---|---|
| CE | ZK Community Edition runtime modules and dependencies |
| PE | CE plus PE modules such as `zkex` and `zml` |
| EE | CE, PE, and EE runtime modules |
| Theme package | The dependencies of the individual theme package |

Use the SBOM belonging to the exact ZK edition and version deployed by your application. An application's final inventory should also include its own libraries and any other frameworks it packages.

# Obtaining the JSON Document

## Binary Archives

The ZK 11.0.0-Beta release build puts `doc/sbom.cdx.json` in each CE, PE, EE, and PE/EE Eval binary archive. Extract the JSON from the archive for your edition and version. It inventories the contents of that archive. Runtime JARs carry license information in `META-INF/LICENSE`. The SBOM JSON is supplied separately from those JARs. [Beta release packaging configuration](https://github.com/zkoss/zk/blob/v11.0.0-Beta/release.gradle#L991-L1009).

## Maven Artifacts

When an edition's SBOM is published to Maven, the JSON appears alongside the runtime JAR as `<artifactId>-<version>-sbom-cyclonedx.json`. To fetch it through Maven, request type `json` and classifier `sbom-cyclonedx` explicitly. A standard ZK runtime dependency resolves the JAR.

### ZK 11.0.0-Beta Eval Downloads

Choose the SBOM for your edition and servlet variant. These files are available from the ZK Maven Eval repository under group ID `org.zkoss.zk`.

| SBOM scope | `11.0.0-Beta-Eval` | `11.0.0-Beta-jakarta-Eval` |
|---|---|---|
| CE (`zk`) | [CE JSON](https://mavensync.zkoss.org/eval/org/zkoss/zk/zk/11.0.0-Beta-Eval/zk-11.0.0-Beta-Eval-sbom-cyclonedx.json) | [CE Jakarta JSON](https://mavensync.zkoss.org/eval/org/zkoss/zk/zk/11.0.0-Beta-jakarta-Eval/zk-11.0.0-Beta-jakarta-Eval-sbom-cyclonedx.json) |
| PE (`zkex`) | [PE JSON](https://mavensync.zkoss.org/eval/org/zkoss/zk/zkex/11.0.0-Beta-Eval/zkex-11.0.0-Beta-Eval-sbom-cyclonedx.json) | [PE Jakarta JSON](https://mavensync.zkoss.org/eval/org/zkoss/zk/zkex/11.0.0-Beta-jakarta-Eval/zkex-11.0.0-Beta-jakarta-Eval-sbom-cyclonedx.json) |
| EE (`zkmax`) | [EE JSON](https://mavensync.zkoss.org/eval/org/zkoss/zk/zkmax/11.0.0-Beta-Eval/zkmax-11.0.0-Beta-Eval-sbom-cyclonedx.json) | [EE Jakarta JSON](https://mavensync.zkoss.org/eval/org/zkoss/zk/zkmax/11.0.0-Beta-jakarta-Eval/zkmax-11.0.0-Beta-jakarta-Eval-sbom-cyclonedx.json) |

For a version without the `-Eval` suffix, check the binary archive or Maven repository for the exact edition and version. The licensed PE/EE repository requires authentication. [ZK Maven repositories]({{site.baseurl}}/zk_installation_guide/maven_setup#add-zk-maven-repository-to-your-projects).

# Building an SBOM from Source

The ZK source build uses the CycloneDX Gradle plugin:

```bash
./gradlew cyclonedxBom
```

Run this in the CE source root to produce `build/reports/bom.json`. In the commercial source root, `cyclonedxBom` produces the EE-scoped `build/reports/bom.json`; the commercial build also provides a PE-scoped task:

```bash
./gradlew cyclonedxBomPe
```

The PE task writes `build/reports/bom-pe.json`. Keep the output with the source version used to generate it. Generation requires the normal build prerequisites and access to that edition's dependencies.

Theme packages use the CycloneDX Maven plugin during the Maven `package` phase and produce a separately named JSON document for each theme variant.

# Using the SBOM

You can import the JSON document into dependency inventory, license review, or vulnerability-management tools that support CycloneDX. Keep the SBOM with the matching deployed release so scan results can be reproduced during an audit.

The SBOM describes the ZK distribution; it is not a vulnerability report. Re-scan it with current vulnerability data as part of your normal release and incident-response process.
