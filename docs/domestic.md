# 三语字幕使用指南

TriCaptions 是 Live Translation & Subtitles v2.6.0 的独立改版。仓库里的英文历史文档、下载链接和商店说明来自原作，涉及国内千问时请以本页为准。

<a id="mac-install"></a>

## 在 Mac 上安装

1. 在苹果菜单的「关于本机」中确认芯片为 Apple M 系列，系统为 macOS 15 或更高版本。本次安装包只支持 arm64。
2. 从 [TriCaptions 官方发布页](https://github.com/Batheinautumnwind/TriCaptions/releases/tag/v2.6.0) 下载 `TriCaptions-2.6.0-macOS-arm64.dmg`。不需要下载页面底部的 Source code 或安装开发工具。
3. 在「终端」中运行以下命令，将输出与发布页的 SHA-256 对照。若数值不一致，请勿打开。

   ```sh
   shasum -a 256 ~/Downloads/TriCaptions-2.6.0-macOS-arm64.dmg
   ```

4. 打开 DMG，把左侧的 TriCaptions 拖到右侧的「应用程序」，推出磁盘映像后从「应用程序」启动。
5. 本包使用本地临时签名（ad hoc），无 Apple Developer ID 签名，未经 Apple 公证。若系统提示无法验证开发者，请先核对下载来源和校验值。只有在你信任该版本时，才可在尝试打开后进入「系统设置 → 隐私与安全性」，找到 TriCaptions 并选择「仍要打开」。如果系统提示应用损坏、含有恶意软件，或单位禁止安装，请停止安装。详见 [Apple 的安全说明](https://support.apple.com/zh-cn/102445)。

安装包不含 API Key、个人预设或会议记录。使用千问时需在本机配置自己的密钥。更新版本请访问 [Releases](https://github.com/Batheinautumnwind/TriCaptions/releases)。

## 第一次打开

1. 在国内阿里云百炼 **华北 2（北京）** [创建专用密钥](https://bailian.console.aliyun.com/cn-beijing/model/settings/api-key)。按需限制到 `qwen3.8-livetranslate-flash-realtime` 与 `qwen-mt-flash` 两个模型，核对可用额度及费用。密钥仅在本机应用的千问输入框保存，不要写入仓库、日志或截图。
2. 选「实时翻译」和现场麦克风。戴耳麦可减少会场回声。播放远程会议时也可以单独选择系统音频。麦克风与系统声音同时开启可能造成重复识别及额外费用。
3. 引擎选「千问实时翻译（北京）」。第一字幕选英语或中文，第二字幕选日语。检查界面上方是否出现「中英自动互译＋日语」。两个目标的顺序很重要。
4. 在「设置 → 阅读」中选「适应窗口」，勾选「在译文下方显示原文」。原文会出现在第一路译文下方，字号较小。若只看到两行，先拉高浮窗或缩小字号，再检查是否误选了「稳定阅读」。
5. 会议配置可以自行保存。公开版不包含任何个人预设，也不会读取原版应用的密钥。

## 排练和投影

- 点「排练」会循环播放示例音频，仍会产生云端调用。仓库只随附上游英文和法文样音。要测试自动切换，可在构建前运行 `python3 scripts/make-local-rehearsal.py`，在自己的 Mac 生成英中英样音。缺少本地生成文件时，三语排练回退到英文。
- 点「开始翻译」后可以先说 “Welcome to our talk.”，稍停，再说“先看第一张图。” 观察译文是否从中文变成英语，日语是否持续更新。中英译文在语段结束后才请求，短句、专名和同一句内中英混说可能误判。
- 先接投影，再打开幻灯片。镜像显示最方便。扩展桌面时把浮窗移到观众屏并锁定，从观众视角翻页检查。只共享幻灯片单个窗口时，会议软件可能不捕获独立字幕浮窗。
- 讲完点停止。隐藏浮窗不会停止计费。敏感会议请先取得必要许可，避免将机密内容交给云端。

## 网络和费用

千问自动模式默认使用北京共享端点 `dashscope.aliyuncs.com`。如需业务空间专属域名，先退出应用，再从终端执行以下命令，将占位符替换为北京业务空间 ID。该变量只接受 ID，不能填网址或密钥。

```sh
QWEN_BEIJING_WORKSPACE='ws-REPLACE' /Applications/TriCaptions.app/Contents/MacOS/live-translation
```

每个音源使用一路实时语音翻译，另有中英文字翻译请求。界面实时估算不包含中英文字翻译费用。请核对[实时语音模型说明](https://help.aliyun.com/zh/model-studio/qwen3-8-livetranslate-flash-realtime)和[百炼定价](https://help.aliyun.com/zh/model-studio/model-pricing)。语音、术语和已转写文本的处理见[隐私说明](privacy.md)。

| 现象 | 先检查 |
| --- | --- |
| 401 | 是否是北京地域密钥，是否带多余空格，是否与业务空间匹配 |
| 原文和日语正常，中英互译为空 | qwen-mt-flash 的权限、额度和网络。文本请求超时后该句会缺译 |
| 报告中的缩写识别不准 | 在「名称与术语」里添加缩写与全称，并用真实麦克风排练 |
| 日语发言不能自动切换 | 此功能按中英两种源语言设计，日语固定为译文 |
