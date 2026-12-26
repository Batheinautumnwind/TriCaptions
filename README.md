# TriCaptions · 中英日三语字幕

**[下载 Mac 安装包 · v2.6.0（DMG）](https://github.com/Batheinautumnwind/TriCaptions/releases/download/v2.6.0/TriCaptions-2.6.0-macOS-arm64.dmg)**　[版本说明和 SHA-256](https://github.com/Batheinautumnwind/TriCaptions/releases/tag/v2.6.0)　[安装指南](docs/domestic.md#mac-install)

适用于 **Apple 芯片（M 系列）和 macOS 15 或更高版本**。打开 DMG，将 TriCaptions 拖到「应用程序」即可，无需编译。此版本仅有本地签名，未经 Apple 公证，首次打开请先阅读[安装指南](docs/domestic.md#mac-install)。使用千问需自备北京地域百炼 API Key。

**讲英语，观众看中文和日语。切回中文，英文译文自动接上，日语继续显示。** 打开原文后，三种语言可以同时出现在幻灯片上。换语言时说完一句，稍停一下，无需切换会议配置。

TriCaptions adds Chinese ↔ English translation and a continuous Japanese caption track to a presentation overlay. It uses Qwen in Beijing and requires an internet connection. Japanese is an output language in this mode.

感谢 **Frédérick Madore** 创作 [Live Translation & Subtitles v2.6.0](https://github.com/fmadore/Live-translation/tree/v2.6.0)。TriCaptions 基于该版本独立开发，沿用上游的音频采集、透明字幕浮窗与会议记录功能，新增简体中文界面、千问北京接口与中英自动互译。

## 讲台上的效果

![新版三语字幕浮窗。英语发言时显示中文和日语，换成中文提问后显示英语和日语，两种情况都保留原文。](docs/tricaptions/demo.png)

上图使用新版浮窗组件和示例文本渲染，未录制现场对话。

千问实时翻译返回原文和日语，应用根据每个语段的文字选择中英互译方向，再向千问 MT 请求译文。中英文译文会稍晚出现。短词、缩写和一句内频繁混说可能影响判断。

## 快速设置

1. 选择「实时翻译」和「现场麦克风」，允许麦克风访问。
2. 选「千问实时翻译（北京）」，在应用内保存自己的北京地域百炼 API Key。
3. 第一字幕选英语或中文，第二字幕选日语。确认出现「中英自动互译＋日语」。
4. 在「设置 → 阅读」选择「适应窗口」，打开「在译文下方显示原文」。把浮窗移到投影屏并锁定。
5. 点「开始翻译」。会后点「停止」，按需导出文字记录。

<img src="docs/tricaptions/languages.png" width="480" alt="三语字幕配置，第一字幕为英语，第二字幕为日语">

[使用指南与常见问题](docs/domestic.md) · [数据处理说明](docs/privacy.md) · [安全说明](SECURITY.md)

## 从源码构建（可选）

准备 macOS 15 或更高版本、Xcode 命令行工具、CMake、Rustup 和 Node.js 24。Rust 版本由仓库中的 `rust-toolchain.toml` 指定。

```bash
git clone https://github.com/Batheinautumnwind/TriCaptions.git
cd TriCaptions
npm ci
node scripts/build-transcribe-helper.mjs aarch64-apple-darwin
npm run tauri build -- --bundles app --config src-tauri/tauri.cohere.conf.json
```

应用位于 `src-tauri/target/release/bundle/macos/TriCaptions.app`。可在构建前执行 `python3 scripts/make-local-rehearsal.py`，在自己的 Mac 上生成中英文交替的排练样音。默认随附上游的英文和法文样音。

## 隐私与费用

每个音源使用一路 `qwen3.8-livetranslate-flash-realtime` 实时语音翻译和按语段调用的 `qwen-mt-flash` 文本翻译。语音、术语与转写文本会发往北京百炼。请在获得必要许可后使用。排练也会产生用量，界面语音估算不含文本费用。请勿把密钥写入源码、截图或问题报告。

## 署名与许可 · Attribution and licensing

- 上游作品 © 2026 Frédérick Madore，保留 [MIT 原文](LICENSE.upstream) 和原有权利。
- 本项目新增部分 © 2026 Batheinautumnwind，采用 [MIT + NO CLAUDE（MITNC-1.0）](LICENSE)。这是附带使用限制的源码公开许可。混合文件仅新增部分适用该许可。
- [署名与许可范围](NOTICE.md) · [第三方资源许可](src-tauri/resources/licenses) · [引用信息](CITATION.cff)

Upstream code remains available under its original MIT license. MITNC-1.0 applies only to the original contributions in this derivative. See [NOTICE.md](NOTICE.md) for scope.
