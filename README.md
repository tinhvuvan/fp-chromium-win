# fp-chromium-win

Windows x64 build of [ungoogled-chromium](https://github.com/ungoogled-software/ungoogled-chromium)
**158.0.8127.107** with the fingerprint patches of
[adryfish/fingerprint-chromium](https://github.com/adryfish/fingerprint-chromium)
(tag `148.0.7778.215`) ported to Chromium 158.

Based on [ungoogled-chromium-windows](https://github.com/ungoogled-software/ungoogled-chromium-windows)
`158.0.8127.107-1.1`; see that project for the build requirements.

## What differs from upstream ungoogled-chromium-windows

- `patches/fingerprint/` — the 18 fingerprint patches, rebased on 158 (20 of 92 hunks
  re-done by hand), plus `100-qualify-switches.patch`, which writes the ungoogled switch
  constants as `::switches::k…` so they cannot resolve to `blink::switches` in 158.
- `build.py` (CI mode) compiles `patches/fingerprint/preflight_sources.txt` first, so a
  porting error fails the first stage instead of the last one.
- Only the x64 workflow is kept; it runs on `workflow_dispatch`.

Command-line switches are the same as fingerprint-chromium (`--fingerprint=<seed>`,
`--fingerprint-platform`, `--fingerprint-brand`, `--timezone`, `--disable-spoofing=…`, …).

## Licenses

ungoogled-chromium, ungoogled-chromium-windows and fingerprint-chromium are BSD-3-Clause;
Chromium is BSD-3-Clause with third-party components under their own licenses.
