# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org).

## [0.1.0] - 2026-11-30

### Added

- `list_models`: browse the model catalogue with context length, capabilities and USD pricing.
- `list_launches`: browse community models on the Userouter launchpad and their `launch/…` ids.
- `chat`: run a prompt or conversation on any model, with token and cost reporting.
- `get_balance`, `get_usage`: account balance, daily allowance and recent billed requests.
- `get_tee_receipt`: signed enclave receipts for confidential (`tee/…`) responses.
- Configuration through `USEROUTER_API_KEY`, `USEROUTER_DEFAULT_MODEL`, `USEROUTER_BASE_URL` and `USEROUTER_TIMEOUT_MS`.

[0.1.0]: https://github.com/userouter/userouter-mcp/releases/tag/v0.1.0
