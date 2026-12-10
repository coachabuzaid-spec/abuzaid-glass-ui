# abuzaid-glass-ui
Coach Abuzaid Open Source Labs — Experimental public alpha. Not production-ready.

Framework-independent glass surface CSS with solid fallback

A minimal CSS alpha: reusable glass surfaces and focus styles. No React components yet. The fallback is opaque; translucent surfaces require contextual contrast evaluation. Reduced transparency support varies by browser. Visual, keyboard and cross-browser review are required before a stable release.

Node.js 20+, no runtime dependencies. Run npm test. Review integration requirements before production use.

## Release status

Framework-independent CSS surface and focus styles, plus a deterministic attribute helper. The default surface is opaque; optional translucency requires contextual contrast assessment. Qualified on Chrome, Edge, Firefox and WebKit in 64 visual cases (320–1440 px, RTL/LTR, opaque/translucent), keyboard focus and high-contrast media. No claim of full WCAG compliance, native device coverage, or complete UI framework.

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Expanded browser checks on Chrome, Edge, Firefox and WebKit; no claim of native device support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-glass-ui/releases/download/v1.0.0/abuzaid-glass-ui-1.0.0.tgz
Registry publication is separate and not yet confirmed.


## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Forced-colors override now applies to translucent surfaces with sufficient specificity. CSS source assertions are not a substitute for browser accessibility testing.

## 1.1.0-beta.1: opt-in surfaceAttributes with compact density and adaptive grid. Default opaque surface unchanged. CSS declaration tests only; computed layout and accessibility need browser validation.
