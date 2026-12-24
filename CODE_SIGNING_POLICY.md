# Code Signing Policy

Free code signing **requested from** [SignPath.io](https://signpath.io) / [SignPath Foundation](https://signpath.org). Once the application is approved, Windows installers are signed by SignPath.io using a certificate issued in **SignPath Foundation's name**. Until then, published builds are **unsigned**.

## Scope

This policy applies to all officially published Windows installers and executable artifacts of **SHENJI剪辑** released through the [Junyi13419/shenji-clip](https://github.com/Junyi13419/shenji-clip) GitHub repository.

## Team Roles

| Role | Members |
| --- | --- |
| **Committers** | `@Junyi13419` (Project Maintainer) |
| **Reviewers** | `@Junyi13419` (Project Maintainer) |
| **Approvers** | `@Junyi13419` (Project Maintainer) |

All release artifacts are built reproducibly on GitHub Actions ([`.github/workflows/desktop-build.yml`](.github/workflows/desktop-build.yml)) from annotated release tags in `Junyi13419/shenji-clip` and verified with `build-provenance.json` SHA-256 hashes before release approval.

## Privacy Policy

SHENJI剪辑 is a local-first desktop application. It does not upload your media files, subtitles, or API keys to SHENJI剪辑 servers unless you explicitly opt in or initiate an action that requires a third-party service.

Specifically:
- **Local media processing**: Video cutting, reframing, caption burning, and rendering run locally on the user's machine; source videos are never uploaded to any SHENJI剪辑 server by default.
- **User-configured AI providers**: Model API keys are stored locally on the device and sent only to the model provider endpoint explicitly configured by the user (or run completely offline with Ollama / LM Studio).
- **Strict opt-in failure diagnostics**: Failure diagnostic logs and redacted video clips (up to 60 seconds) are **disabled by default** (`off`) and are only uploaded after the user explicitly checks the consent options; uploaded diagnostics are automatically deleted after 14 days and are never used to train models.
- **Anonymous analytics & crash reporting**: Anonymous usage analytics (PostHog) and optional crash reports (Sentry, when configured at build time; `send_default_pii` disabled, no video/subtitles/keys) are documented in [Privacy Policy](docs/PRIVACY.en.md) and can be disabled individually at any time in **Settings → App**.
- **No third-party font CDN requests**: The desktop UI uses local and system fonts and makes no external requests to Google Fonts or other third-party font hosts on startup.

## Verification & Support

For SHA-256 verification steps and unsigned-build guidance on other platforms, see [CODE_SIGNING.md](docs/CODE_SIGNING.md). Security and signing inquiries can be directed to [GitHub Issues](https://github.com/Junyi13419/shenji-clip/issues) or `chengjunyi1220@gmail.com`.
