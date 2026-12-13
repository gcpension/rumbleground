# Rumbleground

Built game files for krav-hadgalim.web.app. Every push to `main` deploys the live site and the `slice` test channel through GitHub Actions.

Checks (no server needed): `node arena-check.cjs` and `node perf-check.cjs`. Add `?fps=1` to the site address to see the frame rate while playing; `?noperf13=1` turns the 13/12 smoothness pass off for comparison.
