# abuzaid-glass-ui
Coach Abuzaid Open Source Labs — Experimental public alpha. Not production-ready.

Framework-independent glass surface CSS with solid fallback

A minimal CSS alpha: reusable glass surfaces and focus styles. No React components yet. The fallback is opaque; translucent surfaces require contextual contrast evaluation. Reduced transparency support varies by browser. Visual, keyboard and cross-browser review are required before a stable release.

Node.js 20+, no runtime dependencies. Run npm test. Review security, documentation, license and test coverage before a stable release.

## Release status
This repository is an early open-source preview by Coach Abuzaid Open Source Labs. The current functionality is deliberately limited to the documented scope. Passing unit tests is not evidence of clinical safety, security certification, browser compatibility or production readiness. The previous alpha.2 is published on npm; alpha.3 publication is pending. No guarantees are made.

## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Forced-colors override now applies to translucent surfaces with sufficient specificity. CSS source assertions are not a substitute for browser accessibility testing.
