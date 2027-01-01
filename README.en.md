# DSH Custom Provider Settings Plugin

[中文](README.md) | English

A plugin for the web and desktop editions of [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) that adds global model request headers and extends user-defined custom providers with per-provider headers, image-input declarations, reasoning-level settings, and native system-role compatibility controls. It loads through the DSH plugin system and does not modify Harness source files.

## Quick installation (recommended)

Install the published npm package directly in DSH desktop:

1. Open **Plugins → Add plugin**.
2. Select **npm official source** (`https://registry.npmjs.org/`).
3. Enter `dsh-custom-provider-settings` or pin `dsh-custom-provider-settings@0.12.0`. You can also [download the TGZ from GitHub Releases](https://github.com/supersealwqas/dsh-custom-provider-settings/releases/tag/v0.12.0) for local installation.
4. Click **Install → Enable now**. The plugin is enabled when its status shows **Running**.

[View the package on npm](https://www.npmjs.com/package/dsh-custom-provider-settings)

Plugin **0.12.0** targets DeepSeek Harness **`0.4.0-rc.2`** and declares support for `>=0.2.2-rc.1 <0.5.0-0`. Use the `web` profile for the browser and `desktop` for the desktop app. The plugin UI supports Simplified Chinese and English.

### Changes in 0.12.0

- Follow the active custom provider in Harness 0.4, including standalone provider rows, when saving settings, sending requests and fetching models.
- Save only the fields edited in the plugin. Retry a failed save without losing your draft, or cancel to discard it.
- Match the Gemini API levels in Harness. Each of `minimal`, `low`, `medium`, `high` and `xhigh` uses its own name as the wire value.
- Keep support for the Harness 0.3 advanced settings and folded model rows, including the `baseten`, `chat-template` and `qwen-chat-template` reasoning formats.

> Global request headers apply to every channel and model, including official DeepSeek, built-in third-party, and custom providers. Per-provider headers, model capabilities, and compatibility controls remain limited to providers carrying the Custom tag.

## Features

- Configure `User-Agent` and additional HTTP request headers for each custom provider.
- Configure global `User-Agent` and additional headers in the web or desktop UI for every model request.
- Fill either global or per-provider `User-Agent` fields from common presets while retaining free-form input.
- Apply the same custom headers to normal model requests and Fetch available models.
- Declare each custom model as text-only or text-and-image capable.
- Configure the reasoning levels exposed for each model and map every level to the value sent to its API.
- Set a provider-level default reasoning level.
- Configure the reasoning parameter format for `openai-completions` providers.
- Manage DSH's native `compat.supportsDeveloperRole` switch for each compatible custom OpenAI provider whose endpoint rejects `developer` messages.
- Restore the original Harness request-header behavior by clearing the global headers.

## Demo

### Custom provider settings

The plugin inserts request-header and model-capability fields into the existing custom-provider form. These screenshots illustrate an earlier version; newer Harness versions use updated buttons and layouts. The highlighted areas show `User-Agent`, additional headers, image input, the default reasoning level, and per-model reasoning mappings.

![Custom provider request headers, image input, and reasoning settings](assets/img01.png)

### Reasoning selector

Enabled reasoning levels appear in the conversation composer. The example exposes Default, Off, Low, Medium, High, Xhigh, and Max, with Xhigh selected.

![Reasoning-level selector in the DeepSeek Harness conversation composer](assets/img02.png)

## Installation

The following sections cover installation with the CLI, TGZ packages, and source builds. For installation through the desktop UI, follow [Quick installation](#quick-installation-recommended) above.

### Prerequisites for CLI installation

- DeepSeek Harness `0.2.2-rc.1` through `<0.5.0` (`0.4.0-rc.2` or a matching release is recommended). Use the official CLI matching the running web edition and the CLI shipped with the desktop application for desktop.
- The plugin itself accepts Node.js `^22.19.0` or `>=24.0.0`, but the Harness **0.3+ standalone CLI** requires Node.js `^24.22.3 || >=26.13.1`. Run `npx` for a `0.3.x` / `0.4.x` standalone CLI on Node 24.22.3 or newer (the bundled desktop CLI ships its own runtime and is unaffected by your system Node version).
- The standalone `dsh plugin` command uses pnpm to manage profile plugins. For desktop, use the bundled CLI described below.

Check the environment in PowerShell:

```powershell
node --version
npx --version
corepack enable
pnpm --version
```

If `corepack enable` fails because of insufficient permissions, run it once from an administrator PowerShell or follow the [pnpm installation guide](https://pnpm.io/installation).

When using the CLI, stop the corresponding web service or desktop application before installing, upgrading, or removing the plugin, then restart it when the command completes.

### Install by package name with the CLI

After stopping the corresponding application, install by package name:

```powershell
# Web (replace @0.4.0-rc.2 with the Harness version you actually run)
npx --yes -p @deepseek-ai/dsh@0.4.0-rc.2 dsh plugin --profile web add dsh-custom-provider-settings@0.12.0
# Desktop; replace the installation directory with your actual path
$desktopCli = 'D:\App\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd'
& $desktopCli plugin --profile desktop add dsh-custom-provider-settings@0.12.0
```

The installation source is the registry used to download npm packages and their dependencies; the plugin name or installation address identifies the plugin to install. A custom source must be an npm-compatible registry URL, such as a registry mirror. Do not use `https://github.com/supersealwqas/dsh-custom-provider-settings` as the source. A GitHub repository URL can be entered as the plugin installation address, but it does not replace the npm registry. GitHub and TGZ installations still download dependencies from the npm registry.

### Obtain the 0.12.0 package (local build)

Run the “Build from source” steps below in this repository to produce `dist\dsh-custom-provider-settings-0.12.0.tgz`. Both installation commands below use this file. If you downloaded a TGZ from GitHub Releases instead, place it in `dist` or replace the path in the commands with its actual location.

### Build from source (optional)

Alternatively, run these commands in the repository to package the current source:

```powershell
npm install
npm test
New-Item -ItemType Directory -Force .\dist | Out-Null
npm pack --pack-destination .\dist
```

Skip this step if you downloaded the release package.

### Install into the web edition

```powershell
npx --yes -p @deepseek-ai/dsh@0.4.0-rc.2 dsh plugin --profile web add .\dist\dsh-custom-provider-settings-0.12.0.tgz
npx --yes -p @deepseek-ai/dsh@0.4.0-rc.2 dsh web
```

The WebUI listens on `127.0.0.1:3080` by default; open the URL printed at startup. If your global `dsh --version` matches the version you intend to run, the shorter `dsh plugin ...` and `dsh web` forms are equivalent.

### Install into Windows desktop

Use `resources\runtime\cli\bin\dsh.cmd` under the desktop installation directory. This example uses `D:\App\DeepSeek Harness`; replace it with your actual installation directory:

```powershell
$desktopCli = 'D:\App\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd'
& $desktopCli --version
& $desktopCli plugin --profile desktop add (Resolve-Path .\dist\dsh-custom-provider-settings-0.12.0.tgz).Path
```

Reopen DeepSeek Harness from its desktop shortcut afterward. The ordinary npm CLI does not manage the `desktop` profile; use the bundled CLI for these commands.

The two profiles manage plugins and configuration independently. Installing into the web profile does not install into desktop, or vice versa. If you use a custom `DSH_HOME`, the CLI command and its corresponding application must use the same directory.

The `dist` directory and TGZ files are ignored by `.gitignore` and are not committed with the source.

### Upgrade with the CLI

Stop the corresponding application and run that profile's `add` command again with the updated TGZ. DSH updates the installed plugin without requiring a separate removal. After rebuilding the source, reinstall the new package before restarting the application.

When repacking the same version for testing, give the TGZ a new filename (for example, append its content hash) before running `add`; otherwise pnpm may reuse its cached package from the same path.

### Uninstall with the CLI

```powershell
# Web
npx --yes -p @deepseek-ai/dsh@0.4.0-rc.2 dsh plugin --profile web remove dsh-custom-provider-settings
# Desktop, using $desktopCli from above
& $desktopCli plugin --profile desktop remove dsh-custom-provider-settings
```

Restart the corresponding application to remove the plugin controls and global request-header overrides. Image input, reasoning levels, and `compat` fields are native Harness provider settings and can still be managed in the Models settings.

## Usage

1. Open Settings > Models.
2. In the Global model request headers area at the top of the model list, enter a `User-Agent` or other headers. Leave it empty to keep Harness defaults.
3. If needed, edit a provider carrying the Custom tag that already contains a model, or choose Add model provider > Custom model API and enter its models.
4. In the inserted per-provider Request headers area, configure headers for that custom provider; matching local values take precedence over global values.
5. For a compatible custom OpenAI provider, enable `Send system prompts with the system role` when its endpoint rejects the `developer` role. An existing native `supportsDeveloperRole: false` setting appears as an already-checked box.
6. Under Model capabilities, choose each model's input and reasoning capabilities. Select Text and images only when both the API and model support image input.
7. Use the original Apply or Create provider button. The plugin saves its fields after the Harness form succeeds.
8. Start a new conversation and select the model; global headers are applied automatically.

Fetch available models uses the request-header values currently entered in the same form, including values that have not been saved yet. This allows model discovery to work with endpoints that require a particular `User-Agent` or another custom header.

Clearing unsaved per-provider headers before fetching models removes the previously saved extra headers while preserving Harness defaults and credentials. Desktop discovery uses the application's native transport and does not require an additional web service.

Global headers are also applied to model discovery. The merge order is Harness defaults, global headers, then custom-provider headers, so matching local values have the highest priority.

Both global and per-provider `User-Agent` fields include these presets:

- `claude-cli/2.1.161 (external, cli)`
- `claude-cli/2.1.161`
- `claude-code/1.0.0`
- `claude-code/0.1.0`
- `Kilo-Code/1.0`

Selecting a preset replaces the current text field value. The field remains editable, so any other `User-Agent` can be entered manually.

## Verify image input

1. Set the model's input capability to Text and images and save the provider.
2. Start a new conversation with that model.
3. Upload a PNG or JPEG containing a unique string such as `VISION-7392`.
4. Ask the model to return only the string visible in the image.

A correct response confirms that Harness accepted the attachment and the endpoint processed it. This setting declares model capability to Harness; it cannot add vision support to an API or model that does not already provide it.

## System-role compatibility

The checkbox is a WebUI layer over DSH's native pi-ai compatibility setting. The plugin does not intercept or rewrite the JSON request body.

- Checked: writes `compat.supportsDeveloperRole: false` for the current custom provider.
- Unchecked: removes only `supportsDeveloperRole`, restoring DSH/pi-ai automatic detection.
- Scope: applies to every model under that provider, without changing other providers.
- Preservation: leaves neighboring fields such as `thinkingFormat` and `supportsReasoningEffort` unchanged.

The control appears only for custom OpenAI protocols whose native pi-ai compatibility type supports this field.

## Stored settings

Newer Harness versions store editable configuration in each profile's `cordis.patch.yml`. The default Windows locations are:

- Web: `%USERPROFILE%\.dsh\profiles\web\cordis.patch.yml`
- Desktop: `%USERPROFILE%\.dsh\profiles\desktop\cordis.patch.yml`

With a custom `DSH_HOME`, use `profiles\<profile>\cordis.patch.yml` below that directory. Open configuration file in Settings opens the file used by the current application. The configuration structure is:

```yaml
- id: dsh-custom-provider-settings
  name: dsh-custom-provider-settings
  config:
    globalHeaders:
      User-Agent: my-global-client/1.0
      X-Client-Name: all-models

- id: llm-pi-ai
  name: '@deepseek-ai/dsh-llm-pi-ai'
  config:
    providers:
      relay:
        headers:
          User-Agent: my-client/1.0
          X-Client-Name: my-client
        reasoning: high
        compat:
          thinkingFormat: deepseek
          supportsDeveloperRole: false
        models:
          - id: example-model
            input: [text, image]
            reasoningEfforts:
              low: low
              medium: medium
              high: high
```

Header values are stored as ordinary text in the profile configuration. Keep API keys and other secrets in the Harness credential field instead of custom headers. Harness handles migration from the old `settings.yaml`; that file is no longer the active configuration store in current versions.

Clearing the global headers removes the global override and restores the original Harness request-header behavior. Clearing a provider's headers only removes that provider's extra override.

## Troubleshooting

### Startup fails with `Cannot read properties of undefined (reading 'llm')`

Upgrade Harness to a supported version (such as `0.4.0-rc.2`), install plugin `0.12.0` using the steps above, and restart the corresponding application. This error was reported with plugin `0.5.0` on a newer Harness version. Since version `0.10.0` the plugin prefers the current Remote interface and handles a missing legacy `connection.api`; changing model JSON or deleting configuration is unnecessary. See [Related issue #1](https://github.com/supersealwqas/dsh-custom-provider-settings/issues/1).

### Startup reports `Plugin dsh-custom-provider-settings@0.10.0 is incompatible with dsh 0.3.0-rc.5`

Version `0.10.0` only declared `dsh-typert-protocol` peers `^0.2.1-rc.5 || ^0.2.2-rc.1` in `peerDependencies`, so Harness 0.3's version gate rejects it and blocks profile startup; its UI mounting also targets the pre-0.3 DOM. Do not force `0.10.0` with an `allow-version` exemption alone—upgrade to `0.12.0`, which declares an `engines.dsh` range and supports the 0.3 settings UI.

### The plugin settings do not appear

Confirm that the web edition uses the `web` profile and the desktop edition uses `desktop`, then restart the corresponding application. The global header area appears at the top of the Models list; a custom provider without models has no editable model-capability settings. Plugin 0.9.0 and 0.10.0 have version-gate or component-structure incompatibilities with Harness 0.3+; install 0.12.0.

### Fetch available models still fails

Confirm the Base URL, API key, and API protocol first, then check every `User-Agent` or additional header required by the endpoint. The plugin includes unsaved header values from the active form in the discovery request.

### Reasoning levels or image upload are missing in a conversation

Save the provider, start a new conversation, and select the model again. Reasoning levels must be enabled for that model, and image upload requires the model to be declared as Text and images.

### A third-party DeepSeek endpoint rejects the developer role

Edit the compatible custom OpenAI provider, enable `Send system prompts with the system role`, save it, and start a new conversation. The setting is scoped to that provider; the official DeepSeek provider and other custom providers keep their existing request roles.

### The endpoint works, but the checkbox looks unchecked

Open the provider editor after restarting the application. The checkbox reads the effective native `llm-pi-ai.providers.<provider>.compat.supportsDeveloperRole` value. If the profile configuration already contains `false` but the UI remains unchecked, force-refresh the browser page or fully exit and reopen the desktop application to load the current plugin version.

## Verification results

### 0.12.0 on Harness 0.4.0-rc.2

- All 41 tests passed with both the existing project dependencies and the Harness `0.4.0-rc.2` dependencies. Coverage includes standalone providers, header removal, cancellation and retries, and Gemini level constraints.
- An isolated web profile with a local mock API verified both Simplified Chinese and English settings, model discovery, provider creation and reopening, fallback to global headers, and preservation of image, reasoning and system-role settings.
- These checks used no paid model APIs. The results below cover earlier versions.

### 0.11.0 (Harness 0.3 / 0.4 adaptation)

- Automated tests: `npm test` passes **34 tests**, including new Harness 0.3 fixtures for open `ProviderEditor` cards, `FoldSection` advanced settings, folded model-row reads, refused-save handling, custom creation cards, and non-configurable `discoverModels` proxies.
- Upstream gate checks: evaluated `0.11.0` with `evaluatePluginCompatibility` from `dsh-app-boot` `0.2.2-rc.1`, `0.3.0-rc.5`, and `0.4.0-alpha.1`. All allow `0.2.2-rc.1`, `0.3.0-rc.4`, `0.3.0-rc.5`, `0.4.0-alpha.1`, and `0.4.0-rc.1`, reject `0.1.5` and `0.5.0-alpha.1` / `0.5.0`, and flag the old `0.10.0` manifest as incompatible on `0.3.0-rc.5`.
- Remote protocol checks: applied the plugin's manual `Remote` marker against the real `typert-protocol` `Remote` and `remoteMethods` from `0.2.2-rc.1`, `0.3.0-rc.5`, and `0.4.0-alpha.1`; all registered `discoverModels` with `kind: "direct"`.
- Desktop installation check: after installing the TGZ with the Harness `0.3.0-rc.5` desktop bundled CLI, `plugin list` reports no version incompatibility warning.

### Historical results for 0.10.0

Version 0.10.0 completed the following checks on 2026-11-04. Harness `0.2.2-rc.1` was used except for the older-version regression checks. Each group covers a different scope:

| Test group | Result | Scope |
| --- | --- | --- |
| Automated tests | 30 passed | Client saves, settings API, model discovery, request headers, and package configuration |
| Real Harness request pipeline + local mock API | 20 passed | Headers across provider channels, system role, image bytes, 7 reasoning levels, and 8 wire formats |
| Real web UI + local mock API | 19 passed | Chinese/English UI, save/clear, draft model discovery, native field preservation, model reorder/delete, and reload persistence |
| Windows desktop core UI | 10 passed | Form rendering, model discovery, header/system settings save/reopen/clear, original configuration preservation, and test-provider removal |
| Harness `0.2.1-rc.5` backend regression | 9 passed in each of 2 configurations | Original Schemastery 3.18.5 and plugin-local 3.19.0; loading, native Config, RPC without HTTP, and request headers |
| Live API through the web UI | 15 passed | Live model discovery, text and image conversations, the High request parameter, header save/clear, and configuration/conversation reload |
| Direct live API checks | Model listing + 3 inference calls passed | Streaming text, High reasoning content, and synthetic-image recognition |

The live web and direct API checks used `gemini-3.5-flash-lite`. The web image request recorded `reasoningEffort=high` and identified the shapes correctly, but that response contained no reasoning block; the separate direct API reasoning test returned `reasoning_content`. Desktop verification covers the core settings flows listed above, without live model inference or a complete feature review.

## Compatibility and limitations

- Version 0.12.0 was checked against Harness `0.4.0-rc.2`. Older versions may expose fewer native settings.
- Older-version regression checks cover backend compatibility, not the full UI of the older desktop application.
- Mock API checks verify transmitted parameters and data. Live API checks cover the tested endpoint and model capabilities, without establishing support in every third-party model.
- Global headers are injected into every model channel; custom-provider image, reasoning, compatibility, and per-provider header controls mount only on providers reported by Harness with `declared: true`.
- The plugin does not modify official or built-in provider model configuration, although global headers still apply to their API requests.
- Model names, context windows, maximum output values, and other fields owned by the original form are preserved when plugin settings are saved.
- This plugin locates the original accessible labels and mounts its React controls at runtime, so a future Harness form change may require a plugin update.
- The plugin does not patch DeepSeek Harness source files.

## Development and verification

```powershell
npm test
node --check client.js
npm pack --dry-run
```

## Attribution

The reasoning-settings client logic is adapted from [JuneLearn/dsh-reasoning-settings](https://github.com/JuneLearn/dsh-reasoning-settings) under the MIT License.

## License

MIT. See [LICENSE](LICENSE). The license retains the copyright notices for this repository and its adapted upstream source.
