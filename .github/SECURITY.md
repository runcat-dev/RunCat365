# Security Policy

## Supported Versions

RunCat365 is distributed through the Microsoft Store for Windows 10 version 19041.0 or higher. Security support is limited to:

- **Latest Microsoft Store release:** Only the latest version of RunCat365 currently published and available through the Microsoft Store is supported.
- **Next unreleased release:** Code present in this repository that is intended to be included in the next RunCat365 release is also in scope, even if that release has not yet been published to the Microsoft Store.

All earlier Microsoft Store releases are unsupported. Users should update to the latest available Microsoft Store version before reporting an issue whenever possible.

The maintainers may ask reporters to verify whether an issue is reproducible in the latest published version or in the relevant unreleased repository code.

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub Issues, Discussions, or pull requests.** All reports must be written in English.

Submit vulnerabilities privately using GitHub's private vulnerability reporting form at:

https://github.com/runcat-dev/RunCat365/security/advisories/new

You can also open this form from the repository's **Security** tab by selecting **Report a vulnerability**.

### What to include

A useful report should include, where applicable:

- A concise description of the vulnerability and its potential impact.
- The affected RunCat365 version, or the relevant repository branch, commit, or file if the issue affects unreleased code.
- The Windows version and relevant configuration.
- Clear, minimal steps to reproduce the issue.
- The expected behavior and the actual behavior.
- Proof-of-concept material or screenshots, if they can be shared safely.
- Any known prerequisites, attack conditions, or workarounds.

Please avoid sending passwords, access tokens, personal data, or unrelated sensitive information. Do not attach malware or include instructions that could harm other users.

### Coordinated disclosure

- Give maintainers a reasonable opportunity to investigate, reproduce, and address the issue before making it public.
- Do not publicly disclose the vulnerability, publish an exploit, or use the issue against systems or users without authorization.
- Coordinate the disclosure timeline with the maintainers. No fixed response or remediation deadline is promised by this policy.
- Reporters should not access, modify, or delete data belonging to others, disrupt services, or compromise systems to validate a finding. Use only accounts and devices they own or are explicitly authorized to test.

## Scope

A report may be considered when it affects either the latest Microsoft Store release or code in this repository intended for the next release.

Relevant areas include:

- The RunCat365 Windows application and its interaction with Windows APIs.
- Application installation, update, and package-handling behavior (including `WapForStore`).
- Processing of local files, configuration, or other input by RunCat365.
- Security-sensitive behavior introduced by project code or its build and release workflows.

A component is not automatically in scope merely because RunCat365 uses it. Reports about third-party products or services should be sent to their respective maintainers unless the issue demonstrates a security impact caused by RunCat365's integration or configuration.

## Out of Scope

Unless a concrete security impact on a supported release or the next unreleased repository code is demonstrated, the following are generally out of scope:

- Earlier Microsoft Store releases that are not the latest available release.
- Vulnerabilities in unsupported operating systems (including Windows versions older than 10 version 19041.0) or unrelated applications.
- General feature requests, ordinary bugs, or crashes without a security impact.
- Issues requiring physical access to another person's device or an already-compromised system, without a demonstrated additional impact.
- Social engineering, phishing, or attacks against people.
- Denial-of-service reports based solely on resource consumption in unrealistic conditions.
- Findings in third-party dependencies that do not affect RunCat365 or are not exploitable through its use of those dependencies.

The maintainers may assess borderline cases individually.

## Response and Updates

The maintainers will review reports as their availability permits. They may request additional information, provide status updates, or ask the reporter to help validate a proposed fix.

Please understand that:

- A submission does not guarantee that the issue will be accepted as a vulnerability.
- A fix, release, CVE assignment, or specific response time is not guaranteed.
- Any public acknowledgment or credit will be coordinated with the reporter.

Thank you for helping keep RunCat365 and its users safe.
