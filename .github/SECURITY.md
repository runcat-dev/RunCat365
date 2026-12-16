# Security Policy

## Supported Versions

RunCat365 is distributed through the Microsoft Store for Windows 10 version 19041.0 or higher. Security reports are accepted for:

- **Latest Microsoft Store release:** The latest version currently published in the Microsoft Store.
- **Next unreleased release:** Repository code intended for the next RunCat365 release.

Earlier Microsoft Store releases are not supported. Please update to the latest available version before reporting an issue whenever possible.

## Reporting a Vulnerability

Do not report security vulnerabilities through public GitHub Issues, Discussions, or pull requests. Reports must be submitted in English through GitHub's private vulnerability reporting form:

https://github.com/runcat-dev/RunCat365/security/advisories/new

You can also access the form from the repository's **Security** tab by selecting **Report a vulnerability**.

Include the affected version (or branch/commit), Windows version, potential impact, and minimal steps to reproduce. Do not send passwords, tokens, personal data, malware, or harmful instructions.

Please allow maintainers a reasonable opportunity to investigate and address the issue before public disclosure, and do not publish exploits or use vulnerabilities without authorization. Test only using accounts and devices you own or are authorized to test, and do not access, modify, or delete others' data or disrupt services.

## Scope

Reports are in scope when they demonstrate a security impact on the latest Microsoft Store release or repository code intended for the next release. Relevant areas include:

- The RunCat365 Windows application and its interaction with Windows APIs.
- Installation, updates, and package handling, including `WapForStore`.
- Processing of local files, configuration, or other input by RunCat365.
- Security-sensitive behavior introduced by project code or its build and release workflows.

Third-party components are in scope only when the issue demonstrates a security impact caused by RunCat365's integration or configuration.

Generally out of scope: unsupported releases or operating systems, unrelated applications, feature requests, ordinary bugs or crashes without security impact, issues requiring physical access or an already-compromised system, and social engineering/phishing. Borderline cases may be assessed individually.

## Response and Updates

Maintainers review reports as availability permits. Submission does not guarantee acceptance, a fix, a release, a CVE assignment, or a fixed response timeline. Any public credit will be coordinated with the reporter.
