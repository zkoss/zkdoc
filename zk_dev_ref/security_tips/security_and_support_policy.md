---
title: "Security & Support Policy"
description: "ZK’s five-year support lifecycle, security update schedule, compatibility requirements for legacy versions, and support options after End-of-Support."
---

## 1. Release Version Classifications

Each major ZK version has a standard five-year support lifecycle starting on the date of its initial .0 release. This period includes both Active Maintenance and Legacy Support. Potix may extend the support period at its discretion.

See the [Product Release Matrix](#4-product-release-matrix-table) for each version’s current status and End-of-Support (EOS) date.

- **Active Maintenance** applies to the latest major ZK release. During each release cycle, we run automated security analysis, dependency vulnerability scans, and quality checks as part of our CI/CD pipeline.
- **Legacy Support** applies to earlier major versions that have not yet reached EOS. Commercial security maintenance for these versions prioritizes backward compatibility and deployment stability.

## 2. Vulnerability Remediation & Patching Cadence

- **Active Maintenance** — We deliver security fixes and third-party dependency updates through our regular release cycle, typically every 4–6 months.
- **Legacy Support** — We generally release applicable security fixes and third-party dependency updates once a year. We will not backport fixes or updates that introduce breaking changes or are incompatible with the legacy version’s supported environment, including its minimum Java version and framework dependencies.
- **High or Critical Vulnerabilities** — Depending on the impact and technical feasibility, Potix may issue additional security updates outside the regular release schedule for supported versions. The same compatibility requirements apply to all legacy updates, regardless of severity.
- **Customer-Reported Issues** — Commercial customers may contact us about specific security concerns. We evaluate each report to determine whether a patch, workaround, or mitigation guidance may be available.

Customers may need to upgrade to a newer major version to obtain security fixes that cannot be backported. For the most complete security coverage, we recommend using the latest major ZK release.

## 3. After End-of-Support

Public maintenance releases for a major version end on its published EOS date.

Customers who continue to use that version may contact us to discuss support options. Depending on the issue and technical feasibility, Potix may provide a workaround or a customer-specific patch. Customers with an active M&S subscription may be able to use their support hours for this assistance. Additional fees may apply.

We deliver customer-specific patches directly to the customer and do not publish them as official updates.

## 4. Product Release Matrix Table

| Software Line | Lifecycle Classification | Support Period | End-of-Support Date |
|---|---|---|---|
| ZK 10.x (First released in Feb. 2024) | Active Maintenance | 5 years or longer | TBD (no earlier than April 2029) |
| ZK 9.x (First released in Dec. 2019) | Legacy Support | Extended | December 9, 2027 |
| ZK 8.x and older (First released in Oct. 2015 or earlier) | End of Support | Concluded | EOS reached |

For Keikai support periods and EOS dates, see the [Keikai Security & Support Policy](https://doc.keikai.io/dev-ref/Security_and_Support_Policy).

*Last updated December 2026*
