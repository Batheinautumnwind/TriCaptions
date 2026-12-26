// 简体中文界面文案。
import type { Messages } from './en';

export const zh: Messages = {
	qwenCloud: {
		heading: '中英自动互译＋日语 · 千问云端',
		hint: '中英文可直接切换。请开启「在译文下方显示原文」并选择「适应窗口」，以显示三语字幕。',
		label: '中英自动互译＋日语',
		pair: '中英互译',
		estimate: '每个音源按一路语音翻译估算，中英文本互译另计。',
		cost: '仅估算日语实时翻译费用。中英文本互译另计，以百炼账单为准。'
	},
	/** The macOS application menu (`src-tauri/src/app_menu.rs`), in the words the system's own
	 *  applications use. The other systems have no such menu. */
	appMenu: {
		about: '关于“三语字幕”',
		settings: '设置…',
		services: '服务',
		hide: '隐藏“三语字幕”',
		hideOthers: '隐藏其他应用',
		quit: '退出“三语字幕”',
		file: '文件',
		closeWindow: '关闭窗口',
		edit: '编辑',
		undo: '撤销',
		redo: '重做',
		cut: '剪切',
		copy: '拷贝',
		paste: '粘贴',
		selectAll: '全选',
		view: '显示',
		fullScreen: '切换全屏幕',
		window: '窗口',
		minimize: '最小化',
		zoom: '缩放',
		help: '帮助'
	},
	design: {
		geminiTranscribeSummary: '逐字转写，保留语气词。',
		captions: '字幕',
		reading: '阅读',
		app: '应用',
		applies: '更改立即生效。',
		clearFilters: '清除筛选条件',
		newProfile: '保存当前设置…',
		updateProfile: '用当前设置更新',
		rename: '重命名',
		saveName: '保存名称',
		manageProfiles: '管理配置',
		desktopOnly: '请打开桌面应用，加载配置或浏览已保存的会话。',
		selectSession: '选择会话即可查看或导出。',
		custom: '自定义…',
		trayOpen: '打开窗口',
		trayQuit: '退出',
		trayStop: '停止会话',
		trayShow: '显示字幕浮窗',
		trayHide: '隐藏字幕浮窗',
		/** How long the session has run, after its state on the tray's status line. Whole
		 *  minutes: the tray is updated when this changes. */
		trayElapsed: (minutes: number) =>
			minutes < 60
				? `${minutes} 分钟`
				: `${Math.floor(minutes / 60)} 小时 ${String(minutes % 60).padStart(2, '0')} 分钟`
	},
	usability: {
		hold: '完整字幕保留时长（秒）',
		holdHint:
			'仅适用于“适应窗口”和“紧凑”模式。在“稳定阅读”模式下，字幕会保留到滚出窗口或会话结束。',
		pace: '字幕更新方式',
		immediate: '即时',
		steady: '平稳',
		paceHint:
			'“平稳”模式每 450 毫秒合并更新一次未完成的字幕，完整字幕会立即显示。这样可以减少文字跳动，但服务商仍可能修正字幕。',
		bright: '浅色幻灯片',
		dark: '深色幻灯片',
		/** Short enough that both slides fit the settings window at the Large room size. */
		sample: '让大家都能看清字幕',
		preset: '阅读预设',
		standard: '标准',
		projector: '大会场',
		contrast: '高对比度',
		previewHint: '按所选字号预览，实际字幕浮窗的宽度可能不同。',
		geminiVerbatim:
			'Gemini 会逐字转写，保留语气词和说到一半又改口的内容。开启“隐藏语气词”后，字幕浮窗会隐藏语气词，文字记录仍会保留。',
		profiles: '会议配置',
		profileName: '配置名称',
		saveProfile: '保存当前设置',
		loadProfile: '加载配置',
		deleteProfile: '删除配置',
		confirmDelete: '永久删除',
		profileHint:
			'在本机保存设置、外观和字幕浮窗位置，不保存 API 密钥。请在会话停止时加载配置，开始前核对设备并重新选择应用。',
		profileLoaded: '已加载配置。开始前请核对设备和字幕浮窗位置。',
		profileMissing: '有音频设备不可用，已改用 Windows 默认设备。开始前请核对。',
		profileSaved: '已保存配置。',
		chooseProfile: '选择配置',
		title: '会话标题',
		saveTitle: '保存标题',
		search: '搜索标题和转写内容',
		from: '开始日期',
		to: '结束日期',
		dateFormat: 'YYYY-MM-DD',
		chooseDate: '选择日期',
		invalidDate: '请输入有效日期，格式为 YYYY-MM-DD。',
		language: '字幕语言',
		allLanguages: '所有语言',
		unknownLanguage: '自动检测 / 未知',
		noMatches: '没有符合条件的会话。',
		titleSaved: '已保存会话标题。',
		shortcuts: '键盘快捷键',
		shortcutHint: '仅在主窗口处于前台、且焦点位于输入框和对话框之外时生效。',
		shortcutStart: '开始 / 停止会话',
		shortcutDictate: '开始听写 / 停止并复制到剪贴板',
		shortcutOverlay: '显示 / 隐藏字幕浮窗',
		shortcutSize: '增大 / 减小字幕字号',
		shortcutDirection: '按 F2 开始前，互换前两种常用语言',
		shortcutPause: '暂停 / 恢复字幕',
		shortcutMarker: '生成字幕时，在文字记录中添加标记',
		shortcutFind: '在“文字记录”选项卡中查找内容',
		globalShortcuts: '在其他应用中使用快捷键',
		globalShortcutsNote:
			'默认关闭。会话运行或暂停期间，即使正在放映幻灯片或使用会议应用，这两组快捷键也能生效。应用仅接收这两组按键，无法读取其他输入。开始和停止会话仍需在本窗口操作。',
		// `keys` is one combination, or a list already joined with “or”.
		globalRefused: (keys: string, count: number) =>
			`${keys} 已被其他应用占用，无法注册${count === 1 ? '该快捷键' : '这些快捷键'}。本窗口内的快捷键仍可使用。`,
		listening: '正在监听，最近未检测到音频信号',
		/** Something is playing into what is captured, yet only digital silence arrives:
		 *  `AudioLevel.silenced`. On a Mac, a refused System Audio Recording permission. */
		silenced: '正在播放声音，但采集到的音频为静音。系统可能阻止了本应用录音',
		audio: '正在接收音频',
		captions: '正在接收字幕',
		stale: '正在接收音频，但已连续 15 秒未收到字幕。请检查字幕服务和网络连接。',
		connecting: '正在连接…',
		reconnecting: '正在重新连接…',
		paused: '已暂停。继续采集音频，暂停发送',
		error: '音频源因出错而停止',
		idle: '音频源已停止',
		activity: '实时输入状态',
		titleHint: '留空时使用会话日期。'
	},
	locale: {
		/** Name of this language, written in this language, for the language selector. */
		name: '简体中文',
		/** BCP 47 tag used for dates, times and number formatting. */
		tag: 'zh-CN',
		label: '界面语言',
		note: '仅更改界面语言，不影响字幕语言。'
	},
	theme: {
		label: '主题',
		system: '跟随系统',
		light: '浅色',
		dark: '深色',
		note: '选择“跟随系统”后，应用会按 Windows 设置切换浅色或深色模式。字幕浮窗的配色单独设置。'
	},

	// Settings › App: the operator window's own text size, a percentage of the system's.
	textSize: {
		label: '文字大小',
		standard: (percent: string) => `${percent}（默认）`,
		note: '以 Windows“设置 > 辅助功能 > 文本大小”为基础，放大或缩小本窗口的文字。字幕浮窗的字号单独设置。'
	},

	app: {
		name: '三语字幕'
	},

	// Key names as printed on this language's keyboards, joined with + the way Windows writes
	// a key combination.
	keys: {
		ctrl: 'Ctrl',
		// The system-wide keys' Control and Alt: Control on a Mac too, where `ctrl` is Command.
		control: 'Ctrl',
		alt: 'Alt',
		shift: 'Shift',
		space: '空格',
		d: 'D',
		o: 'O',
		m: 'M',
		f: 'F',
		up: '↑',
		down: '↓',
		p: 'P',
		f2: 'F2'
	},

	state: {
		idle: '空闲',
		connecting: '正在连接',
		running: '实时字幕',
		reconnecting: '正在重新连接',
		paused: '已暂停',
		error: '出错',
		/** Shown in place of "Live" while the bundled demonstration is playing. */
		demo: '演示',
		/** Shown in place of "Live" during quick dictation to clipboard. */
		dictating: '正在听写'
	},

	/** Spoken by the status region on a state change. Never drawn. */
	announce: {
		idle: '当前没有进行中的会话。',
		connecting: '正在连接字幕引擎。',
		running: '已开启实时字幕。',
		reconnecting: '连接已断开，正在重新连接。',
		paused: '字幕已暂停，已停止向字幕引擎发送数据。',
		error: '会话出错。'
	},

	mode: {
		translate: '翻译',
		transcribe: '原文字幕'
	},

	source: {
		microphone: '现场麦克风',
		system: '系统音频',
		both: '两者同时',
		/** The microphone tile and meter while the built-in demonstration is selected. */
		demo: '演示音频',
		/** The source chip during a rehearsal, which plays a bundled recording. */
		sample: '示例'
	},

	whisper: {
		cost: '本机处理，无 API 费用',
		title: '本地转写',
		language: '语音语言',
		auto: '自动检测',
		languageHint: '按说话人使用的语言转写。已知语言时建议手动选择，也可在支持的语言中自动检测。',
		model: '模型',
		tiny: 'Tiny（最快）',
		base: 'Base（均衡）',
		small: 'Small（更准确）',
		turbo: 'Large v3 Turbo（Whisper 中最准确）',
		/** Cohere Transcribe 2's models, which the Cohere helper decodes on the processor. */
		'cohere-nano': 'Cohere Nano（快速准确，支持 14 种语言）',
		cohere: 'Cohere 2B（最准确，支持 14 种语言）',
		/** The models' names alone, where the descriptions above would not fit. */
		names: {
			tiny: 'Tiny',
			base: 'Base',
			small: 'Small',
			turbo: 'Large v3 Turbo',
			'cohere-nano': 'Cohere Nano',
			cohere: 'Cohere 2B'
		},
		/** Under the model list when Turbo is chosen for subtitles. */
		turboHint:
			'该模型准确率最高，对硬件要求也最高。实时转写需要 GPU 或高性能 CPU。建议在活动开始前试用。',
		/** Under the model list when a model that only transcribes (Turbo or Cohere's) is still
		 *  chosen but the engine is translation. */
		cannotTranslate: (model: string) => `${model} 仅支持转写。如需翻译成英语，请选择 Small。`,
		/** Under the model list when a Cohere model is chosen. */
		cohereHint:
			'Cohere Transcribe 2 支持英语、法语、德语、意大利语、西班牙语、葡萄牙语、希腊语、荷兰语、波兰语、中文、日语、韩语、越南语和阿拉伯语，共 14 种语言。它在 CPU 上运行，准确率相同时比 Whisper 更快。仅支持转写，不使用自定义人名和术语。',
		/** The local engine's name when a Cohere model runs it, where Whisper's would be. */
		cohereEngine: 'Cohere',
		/** The switch for running Whisper on the graphics processor, and the note under it. */
		graphics: '使用 GPU 加速',
		graphicsNote:
			'兼容的 GPU 可以加快处理速度。如果没有兼容的 GPU 或加速失败，Whisper 会改用 CPU。',
		download: '下载模型',
		/** The model's size, in megabytes. */
		sizeMb: (mb: number) => `${mb}\u00a0MB`,
		/** The pre-flight row's button on a first run: the chosen model and its size. */
		downloadSized: (model: string, mb: number) => `下载 ${model}（${mb}\u00a0MB）`,
		remove: '移除模型',
		cancel: '取消下载',
		ready: '模型已就绪，可离线转写。',
		missing: '请先下载模型再开始。',
		downloading: '正在下载模型…',
		privacy: '音频在本机处理，无 API 费用。待处理音频暂存在临时文件中，处理结束后自动删除。',
		hint: 'Whisper 模型支持 99 种语言。准确率和处理速度因语言和电脑配置而异。',
		processing: '正在完成转写…',
		pending: '待处理音频',
		discard: '丢弃剩余音频',
		discardConfirm: '确定要丢弃剩余音频吗？已生成的字幕会保留，但文字记录将不完整。',
		/** Announced once a discard is confirmed, while the core stops working through it. */
		discarding: '正在丢弃剩余音频…',
		/** Where the latest local session decodes, under the graphics switch. `device` is the
		 *  graphics processor's name from its driver, absent on a Mac. */
		engineGraphics: (device?: string) =>
			device ? `上次会话使用了 GPU（${device}）。` : '上次会话使用了 GPU。',
		engineProcessor: '上次会话使用了 CPU。',
		/** The graphics processor was switched on but could not be used; the driver's or the
		 *  helper's own words follow, untranslated. */
		engineFallback: 'GPU 不可用，Whisper 已改用 CPU 解码。错误信息如下',
		/** The engine row's reason on a processor the build cannot run on; `missing` lists the
		 *  absent instruction sets, e.g. "AVX, AVX2". */
		cpuUnsupported: (missing: string) =>
			`当前处理器缺少 ${missing} 指令集，无法使用此引擎。其他引擎仍可用。`,
		/** The same engine running its translate task: English captions from any of its
		 *  languages. */
		translateTitle: '本地翻译为英语',
		translateLanguageHint:
			'选择要翻译的原文语言。已知语言时建议手动选择，也可由 Whisper 在支持的语言中自动检测。',
		translateHint:
			'可将 99 种受支持语言的语音翻译为英语，目标语言仅限英语。建议选择 Small，Tiny 和 Base 的翻译效果较差。'
	},
	engine: {
		whisper: 'Whisper',
		'whisper-translate': 'Whisper',
		gemini: 'Gemini',
		'gemini-transcribe': 'Gemini',
		openai: 'OpenAI',
		'openai-transcribe': 'OpenAI',
		mistral: 'Voxtral',
		deepl: 'DeepL',
		qwen: '千问',
		ondevice: '内置演示'
	},

	language: {
		searchHint: '输入语言名称或代码。按 ↑/↓ 浏览，按 Tab 置顶当前语言。',
		favourites: '常用语言',
		all: '全部语言',
		noMatches: '没有匹配的语言。',
		second: '第二种字幕语言',
		secondNone: '无',
		secondHint: '同时显示两种语言的字幕。每个音源都会额外开启一路翻译，费用将翻倍。',
		pin: (language: string) => `置顶${language}`,
		unpin: (language: string) => `取消置顶${language}`,
		unsupported: (engine: string, language: string) =>
			`${engine} 不支持${language}，请选择其他语言。`,
		/** In place of the second-language picker, for the engine that writes English only. */
		englishOnly: 'Whisper 只能译为英语，无法设置第二字幕语言。',
		/** Target-language chip when the engine detects the spoken language itself. */
		auto: '自动',
		/** Target-language chip once an auto-detecting engine has reported the spoken language. */
		detected: (name: string) => `自动 · ${name}`
	},

	provider: {
		vendor: {
			whisper: '本机',
			'whisper-translate': '本机',
			gemini: 'Google Gemini',
			'gemini-transcribe': 'Google Gemini',
			openai: 'OpenAI',
			'openai-transcribe': 'OpenAI',
			mistral: 'Mistral Voxtral',
			deepl: 'DeepL',
			qwen: '千问实时翻译（北京）',
			ondevice: '内置演示'
		},
		/** Shown in the mono face under the vendor. Model ids are not translated; the
		 *  demonstration has no model, so it describes itself instead. */
		model: {
			whisper: 'Whisper 或 Cohere Transcribe',
			'whisper-translate': 'Whisper · 仅译为英语',
			ondevice: '内置示例 · 内容固定'
		},
		/** One line under DeepL in the engine picker: why an operator might choose it. */
		deeplNote:
			'实验功能，尚未在现场试用。DeepL 以翻译质量著称，服务商位于欧盟。需订阅 DeepL API 付费套餐（Growth 或更高版本）。',
		/** The same limits in a few words, on its card before it is chosen. */
		deeplLimit: '实验功能 · 需付费套餐',
		/** Under the spoken-language choice, for OpenAI's subtitles. */
		openaiLanguageHint:
			'如已知说话人使用的语言，请在此选择，作为 OpenAI 的识别提示。选择自动检测时，OpenAI 会自行识别语言。',
		/** Under the spoken-language choice, for Mistral's subtitles. */
		mistralLanguageHint:
			'如已知说话人使用的语言，请在此选择，作为 Mistral 的识别提示。选择自动检测时，Voxtral 会自行识别语言。',
		costNote: {
			whisper: '音频在本机处理。待处理的音频暂存于临时文件中，处理结束后自动删除。无 API 费用。',
			'whisper-translate':
				'音频在本机处理。待处理的音频暂存于临时文件中，处理结束后自动删除。无 API 费用。',
			gemini:
				'Gemini 按连接时长收取输入费用，仅在翻译时收取输出费用。停顿和切换幻灯片时，输出费用会相应减少。',
			'gemini-transcribe': 'Gemini 按连接时长收取音频输入费用，仅在有人说话时收取转写文本费用。',
			openai: 'OpenAI 在连接期间按分钟收取音频输入和文本输出费用。',
			'openai-transcribe': 'OpenAI 在连接期间按分钟收取音频输入费用，包括停顿时间。',
			mistral: 'Voxtral 按会话期间传输的音频时长计费，单位为分钟。',
			deepl:
				'DeepL 优先抵扣付费 API 套餐内的语音时长。此处显示的是超出套餐后每小时音频的参考价格。',
			qwen: '百炼北京地域按量计费，每百万音频输入 Token 40 元，文本输出 100 元。双语翻译分两路计费，估算仅供参考。',
			ondevice: '内置演示不采集实时音频，不连接外部服务，也不产生费用。'
		}
	},

	cost: {
		/** Appended to a published rate: "$3.06" + "/hr". */
		perHour: '/小时',
		free: '免费',
		twoLanguages: '×2 种语言',
		estimate: '预估费用',
		twoSources: '×2 个音源'
	},

	/** The spending guard for cloud engines (`spendingGuard.ts`): its choices in Settings › App
	 *  and the notices it puts above the stage. */
	guard: {
		heading: '云端费用管理',
		idlePause: '无新字幕时自动暂停的等待时长',
		costWarning: '预估费用超过以下金额时提醒',
		durationWarning: '会话达到以下时长时提醒',
		never: '从不',
		minutes: (n: number) => `${n} 分钟`,
		hours: (n: number) => (n === 1 ? '1 小时' : `${n} 小时`),
		note: '仅适用于云端引擎。本地转写和内置演示免费。自动暂停与手动暂停一样，会保留当前会话、计时和文字记录。提醒不会中断会话。',
		idlePaused: (minutes: number) =>
			`已连续 ${minutes} 分钟无新字幕，现已暂停。恢复前不会发送音频或产生费用。`,
		costPassed: (amount: string) => `本次会话的预估费用已超过 ${amount}，会话仍在继续。`,
		durationPassed: (hours: number) =>
			hours === 1
				? '本次会话已运行 1 小时，仍在继续。'
				: `本次会话已运行 ${hours} 小时，仍在继续。`,
		resume: '继续',
		dismiss: '关闭',
		/** Puts the paused suggestion on the overlay, from the idle-pause notice. */
		showNotice: (text: string) => `在字幕浮窗显示“${text}”`
	},

	applications: {
		recovery:
			'已停止采集所选应用的音频。应用关闭或重启后，请重新选择。系统不会自动切换到其他音源。',
		mode: '系统音频采集',
		output: '所选输出设备的全部音频',
		application: '单个应用',
		choose: '选择应用',
		unsupported:
			'采集单个应用的音频需要 Windows 内部版本 20348 或更高版本。如需采集全部输出音频，请手动选择该模式。',
		hint: '采集所选应用及其子进程的音频，包括通知音。选择浏览器时可能会采集多个标签页的声音。',
		missing: '应用不可用，请重新选择',
		empty: '未找到可访问的应用窗口。请打开应用后刷新。',
		reselect: '停止并选择应用'
	},
	devices: {
		refresh: '刷新设备',
		refreshing: '正在刷新设备…',
		output: '系统音频输出',
		missing: '所选设备不可用',
		retry: '停止并重试',
		fallback: '停止并使用默认设备重试',
		recovery:
			'音频采集设备出现故障。重试会结束当前会话，停止所有仍在运行的音源，并开启新会话。文字记录将保留。',
		idleFallback: '已保存的音频设备不可用。下次会话将使用 Windows 默认设备。'
	},
	/** The banner that continues a cloud source with offline Whisper after it ended mid-session
	 *  (`SourceFallbackBanner.svelte`, #248). */
	fallback: {
		region: '继续会话',
		ended: (source: string, engine: string) => `${source} 的 ${engine} 已停止生成字幕。`,
		reconnecting: (source: string, engine: string) =>
			`${source} 的 ${engine} 已尝试重连 30 秒。在你做出选择前，引擎会继续重试。`,
		whisper: (engine: string) => `改用离线 ${engine} 继续`,
		spoken: '继续显示原文字幕',
		keepsEnglish: '离线 Whisper 将继续译为英语。',
		cannotTranslate: (engine: string, language: string) =>
			`离线 ${engine} 无法译为${language}，将继续显示原文字幕。`,
		modelCannotTranslate: (model: string) => `${model} 不支持翻译，将继续显示原文字幕。`,
		bothSources: '两个音源都将改用此引擎。',
		switching: '正在切换引擎…',
		continued: (source: string, engine: string) => `${source} 已改用 ${engine} 继续生成字幕。`,
		/** The marker put in the transcript at the switch, in the interface language of the
		 *  moment. */
		marker: (source: string, engine: string) => `${source} 从此处起使用 ${engine}`,
		/** The engine's name inside the sentences above. */
		offline: (engine: string) => `离线 ${engine}`,
		notNow: '暂不切换'
	},
	rail: {
		locked: '会话设置已锁定',
		lockedNote: '停止会话后即可修改这些设置。',
		demoNote: '正在播放内置演示，不采集麦克风或系统音频。',
		rehearsalNote: '正在播放示例录音，不采集现场声音。',
		dictationNote:
			'快速听写仅采集麦克风音频，停止时会将文字复制到剪贴板。字幕浮窗、Zoom 共享和文字记录均不受影响。',
		chip: {
			mode: '模式',
			source: '音源',
			roomReads: '字幕语言',
			engine: '引擎'
		},
		arriving: '正在接收音频',
		stop: '停止字幕',
		stopping: '正在停止…',
		pause: '暂停',
		resume: '继续',
		pauseNote: '已暂停，字幕引擎已断开连接，暂停期间不计费。音量表仍显示现场音量。',

		step: {
			whatToShow: '显示内容',
			whereFrom: '音频来源',
			engine: '引擎',
			/** Step 04's heading, which asks a different question per mode. */
			roomReads: '字幕语言',
			demoLanguage: '演示语言',
			spokenLanguage: '语音语言'
		},

		translate: {
			title: '实时翻译',
			desc: '自动识别语音并译为所选字幕语言。'
		},
		transcribe: {
			title: '原文字幕',
			desc: '使用 Whisper 或 Cohere 在本机转写，也可使用 Voxtral、Gemini 或 OpenAI 在云端转写。支持导出为纯文本、Markdown、SRT 或 VTT。'
		},

		sourceHint:
			'系统音频会采集通过所选输出设备播放的声音，包括 Zoom、Teams、浏览器标签页和媒体播放器的声音。',
		/** With Both sources: a switch to leave out the room microphone's copy of a call played
		 *  through the room's loudspeakers, and the note under it. */
		dropMicEcho: '过滤麦克风收录的通话回声',
		dropMicEchoNote:
			'使用扬声器外放通话时，如果麦克风收录的内容与刚刚播放的系统音频重复，就会跳过这条字幕。通话有声音时，麦克风字幕会延迟几秒写入文字记录。使用耳机时无需开启。',
		demoSourceHint:
			'内置演示使用固定示例。如需为麦克风或系统音频生成实时字幕，请选择 Whisper、Voxtral 或 Gemini。',
		micDevice: '麦克风设备',
		systemDefault: '系统默认',
		/** In place of `systemDefault` when the system lists no microphone at all. */
		noMicrophone: '未找到麦克风',
		/** Appended to the name of the device Windows would pick on its own. */
		isDefault: (name: string) => `${name}（默认）`,

		/** Step 04 with Gemini Transcribe, under its spoken-language picker. */
		geminiLanguageHint:
			'Gemini 按说话人使用的语言生成原文字幕。指定语言有助于稳定识别短句。选择自动检测时，字幕语言会随说话人切换。',
		flipHint: '开始前可用以下快捷键对调前两种常用语言',
		demoLanguageHint: '选择内置演示的语言。此模式用于演示字幕浮窗和导出功能，不采集现场声音。',

		/** Step 04: the names and terms the engine is asked to favour for the session. */
		glossary: {
			heading: '名称与术语',
			summary: (n: number) => (n === 0 ? '无' : n === 1 ? '1 条' : `${n} 条`),
			hint: (engine: string) =>
				`${engine} 会优先采用这里的人名、机构名、缩写和专业术语写法。每条填写一个名称或术语，下次启动会话时生效。`,
			whisperLimit:
				'Whisper 会将列表作为简短提示。条目达到几十条后，可能只有靠前的条目生效，请把最重要的放在前面。',
			/** In place of the two notes above when a Cohere model runs the local engine. */
			engineLimit: (engine: string, limit: number) =>
				`仅向 ${engine} 发送前 ${limit} 条，请把最重要的放在前面。`,
			importHint:
				'批量添加时，可粘贴多行文本，或导入 .txt 或 .csv 文件。每行填写一个名称或术语，表格仅读取第一列。',
			cohereIgnores: 'Cohere 不使用名称与术语列表。列表会保留，供其他引擎和 Whisper 模型使用。',
			count: (n: number, max: number) => `已添加 ${n} 条，上限 ${max} 条。`,
			empty: '暂无名称或术语。',
			add: '添加名称或术语',
			addButton: '添加',
			remove: (term: string) => `移除“${term}”`,
			added: (term: string) => `已添加“${term}”。`,
			removed: (term: string) => `已移除“${term}”。`,
			search: '搜索列表',
			noMatch: '没有匹配的条目。',
			importFile: '从文件导入…',
			exportFile: '导出…',
			exportName: '名称与术语.txt',
			clear: '全部清空',
			clearConfirm: (n: number) => (n === 1 ? '移除此条目' : `移除全部 ${n} 条`),
			cancel: '取消',
			cleared: '列表已清空。',
			imported: (added: number, duplicate: number, length: number, full: number) =>
				[
					added === 1 ? '已添加 1 条。' : `已添加 ${added} 条。`,
					duplicate ? `${duplicate} 条已在列表中。` : '',
					length ? `${length} 条过长，已跳过。` : '',
					full ? `列表已满，未能添加 ${full} 条。` : ''
				]
					.filter(Boolean)
					.join(' '),
			importFailed: '无法读取文件。请选择文本或 CSV 文件。',
			exported: (path: string) => `列表已保存到 ${path}。`,
			exportFailed: '无法保存列表。',
			problem: {
				length: (max: number) => `每条最多 ${max} 个字符。`,
				duplicate: (term: string) => `“${term}”已在列表中。`,
				full: (max: number) => `列表最多可包含 ${max} 个名称或术语。请先移除一条。`
			}
		}
	},

	settings: {
		heading: '设置',
		openLabel: '打开设置',
		closeLabel: '关闭设置',
		appearance: '字幕外观',
		/** Says where to look while choosing. The stand-in caption the overlay shows in
		 *  placement mode is set in whatever is chosen here, so placement is the preview. */
		appearanceNote: '调整字幕浮窗位置时，可在投影画面上预览这里设置的字幕样式。'
	},

	history: {
		stored: '文字记录保存在本机，直至你手动删除。',
		heading: '历史记录',
		enable: '自动将会话保存到本机',
		privacy:
			'默认关闭。开启后仅保存此后定稿的字幕，不保存音频。关闭后已有会话仍会保留，可在此删除。',
		retry: '重新保存',
		refresh: '刷新',
		empty: '暂无已保存的会话。',
		failed: '无法更新历史记录。',
		/** In front of a failed copy, export, rename or delete; `failed` is for the listing. */
		actionFailed: '上次对该会话的操作未完成。',
		auto: '自动检测语种',
		sameLanguage: '同语种字幕',
		unfinished: '进行中或已中断 · 时长截至上次保存',
		unreadable: '无法读取的会话',
		delete: '删除',
		confirmDelete: '永久删除',
		cancel: '取消',
		copy: '复制文字记录',
		copied: '已复制文字记录。',
		fullTranscript: '已保存的文字记录',
		selectAll: '全选当前列表',
		select: (name: string) => `选择“${name}”`,
		selected: (n: number) =>
			n === 0 ? '未选择会话' : n === 1 ? '已选择 1 个会话' : `已选择 ${n} 个会话`,
		clearSelection: '取消选择',
		deleteSelected: '删除所选会话',
		confirmDeleteSelected: (n: number) => (n === 1 ? '永久删除 1 个会话' : `永久删除 ${n} 个会话`),
		selectionFormat: '所选会话的导出格式',
		saveSelected: '将所选会话保存到文件夹…',
		deletedMany: (n: number) => (n === 1 ? '已删除 1 个会话。' : `已删除 ${n} 个会话。`),
		savedMany: (n: number, folder: string) =>
			n === 1 ? `已将 1 份文字记录保存到 ${folder}` : `已将 ${n} 份文字记录保存到 ${folder}`,
		skipped: (n: number) =>
			n === 1
				? '已跳过 1 个会话，因其无法读取或缺少字幕所需的时间信息。'
				: `已跳过 ${n} 个会话，因其无法读取或缺少字幕所需的时间信息。`,
		/** In front of the first failure of a batch, in place of `actionFailed`. */
		batchFailed: (failed: number, total: number) =>
			`所选的 ${total} 个会话中，有 ${failed} 个未能完成操作。`
	},
	overlayControls: {
		stable: '稳定阅读',
		cleanSpeech: '隐藏语气词',
		cleanSpeechHint: '仅在字幕浮窗中隐藏，文字记录保留原文。',
		showOriginal: '在译文下方显示原文',
		showOriginalHint:
			'第一种译文下方用小字显示原文，方便对照。仅在翻译时可用，开启稳定阅读后不显示。',
		fillerWords: {
			heading: '要隐藏的词',
			hint: '列表中的词只要单独出现就会被隐藏，不区分语义。“like”“well”“so”等词常有实际含义，添加后可能误删重要内容。',
			empty: '列表为空，所有词都会显示。',
			add: '添加词语',
			addButton: '添加',
			remove: (word: string) => `移除“${word}”`,
			reset: '恢复默认设置',
			added: (word: string) => `已添加“${word}”。`,
			removed: (word: string) => `已移除“${word}”。`,
			restored: '已恢复默认词表。',
			problem: {
				phrase: '每次只能添加一个词，不支持短语。',
				characters: '请使用字母和数字。连字符和撇号只能用在词内。',
				length: (max: number) => `每个词最多可含 ${max} 个字符。`,
				duplicate: (word: string) => `“${word}”已在列表中。`,
				full: (max: number) => `最多可添加 ${max} 个词，请先移除一个。`
			}
		},

		heading: '字幕浮窗',
		captionStyle: '字幕样式',
		captionSize: '字幕大小',
		smaller: '缩小字幕',
		larger: '放大字幕',
		captionLayout: '字幕布局',
		fitWindow: '适应窗口',
		compact: '紧凑',
		captionWidth: '行宽',
		narrower: '缩短字幕行',
		wider: '加长字幕行',
		captionFace: '字幕字体',
		faceDefault: (label: string) => `${label}（默认）`,
		captionColour: '字幕颜色',
		scrimColour: '字幕底色',
		// The quick-pick colours, named for a screen reader.
		swatch: {
			white: '白色',
			paleYellow: '浅黄色',
			mint: '薄荷绿',
			paleBlue: '浅蓝色',
			charcoal: '炭灰色',
			black: '黑色',
			green: '深绿色',
			navy: '藏蓝色'
		},
		scrimOpacity: '底色不透明度',
		weakerScrim: '降低字幕底色的不透明度',
		strongerScrim: '提高字幕底色的不透明度',
		contrast: (ratio: string) => `对比度 ${ratio}:1`,
		contrastOk: '在浅色和深色幻灯片上均清晰可读。',
		contrastLow: (step: string, target: string) =>
			`在浅色或深色幻灯片上，${step}的对比度低于 ${target}:1。`,
		contrastStep: {
			live: '实时字幕',
			final: '已定稿的字幕',
			label: '发言人标签',
			lead: '上一行末尾的文字'
		},
		reset: '重置',
		resetLabel: '恢复字幕浮窗的默认外观',
		move: '移动浮窗',
		done: '完成',
		moveLabel: '移动字幕浮窗',
		moveDoneLabel: '完成移动字幕浮窗',
		show: '显示浮窗',
		hide: '隐藏浮窗',
		showLabel: '显示字幕浮窗',
		hideLabel: '隐藏字幕浮窗',
		// The overlay's report that its rows are drawn smaller than the size above, or not at
		// all. The visible notice gives the size; the announcement does not, since a resize
		// changes it without anything worth interrupting for.
		fit: {
			smaller: (size: number, rows: number) =>
				rows === 1
					? `浮窗高度不足，字幕已缩小至 ${size} px。`
					: `字幕已缩小至 ${size} px，浮窗高度不足以按所选字号显示 ${rows} 行。`,
			smallerAnnounce: (rows: number) =>
				rows === 1
					? '浮窗高度不足，字幕已自动缩小。'
					: `浮窗高度不足以显示 ${rows} 行，字幕已自动缩小。`,
			noRoom: (rows: number) =>
				rows === 1 ? '浮窗高度不足，无法显示字幕。' : `浮窗高度不足，无法显示 ${rows} 行字幕。`,
			originalHidden: '为给译文留出空间，已隐藏原文。',
			action: (move: string, snap: string) => `先选择“${move}”，再选择“${snap}”即可腾出空间。`
		}
	},

	/** A notice on the overlay in place of the captions, for a break (`overlayNotice.ts`). */
	overlayNotice: {
		openLabel: '在字幕浮窗中显示通知…',
		heading: '浮窗通知',
		field: '通知内容',
		suggestions: '常用通知',
		/** What a preset says on the overlay. */
		presets: {
			paused: '字幕已暂停',
			backSoon: '稍后回来',
			shortBreak: '中场休息'
		},
		show: '显示通知',
		clear: '清除通知',
		untilCaptions: '暂停后恢复字幕时自动清除通知',
		hint: '浮窗将用这行通知替换字幕。通知不会写入文字记录或发送至 Zoom，会话结束时自动清除。',
		/** Under the overlay controls, and said by the status region, while one is showing. */
		showing: (text: string) => `浮窗正在显示“${text}”，暂不显示字幕。`,
		cleared: '浮窗已恢复显示字幕。'
	},

	/** Named overlay placement presets (`overlayPresets.ts`) for one-click switching between
	 *  displays or room layouts. */
	overlayPresets: {
		heading: '已保存的位置',
		saveCurrent: '保存当前位置…',
		nameLabel: '位置名称',
		namePlaceholder: '例如，投影画面底部',
		save: '保存',
		cancel: '取消',
		remove: (name: string) => `移除“${name}”`,
		applied: (name: string) => `浮窗已移至“${name}”。`,
		saved: (name: string) => `已保存位置“${name}”。`,
		removed: (name: string) => `已移除位置“${name}”。`,
		limit: (max: number) => `最多可保存 ${max} 个位置，请先移除一个。`
	},

	window: {
		heading: '窗口',
		minimizeToTray: '最小化到托盘',
		keepRunning: '关闭窗口后在系统托盘中继续运行',
		keepRunningNote:
			'默认关闭，点击关闭按钮即可退出应用。开启后，关闭窗口仍会继续生成字幕，点击托盘图标可重新打开窗口。',
		needsDesktop: '仅桌面版支持，浏览器预览没有系统托盘。'
	},

	support: {
		heading: '支持开发',
		/** Issue #180's copy. Says plainly that paying changes nothing in the app. */
		note: '如果这款应用对你有帮助，欢迎赞助开发。赞助完全自愿，不会解锁额外功能。',
		link: '请我喝杯咖啡',
		opensInBrowser: '（在浏览器中打开）',
		/** The idle stage's credit line, in front of the support link. */
		madeBy: (name: string) => `由 ${name} 开发`
	},

	/** Optional Mac App Store tip jar (issue #203): consumable tips handled by Apple. */
	tips: {
		/** Inline button in the idle credit line (`AppCredit.svelte`) opening Settings › App. */
		creditAction: '打赏…',
		/** Quiet billing note under `support.note` in Settings › App. */
		billingNote: '打赏由 App Store 处理，应用不会收到付款详情。云服务按实际用量另行计费。',
		tier: {
			small: '小额打赏',
			medium: '中额打赏',
			large: '大额打赏'
		},
		opening: '正在打开 App Store…',
		thanks: '感谢你支持三语字幕。',
		pending: '正在等待批准，获批后将自动完成打赏。'
	},

	/** The new-version notice for copies installed from GitHub (issue #217): one line on the
	 *  start screen and a section of Settings › App. Never a dialog, a badge or a reminder. */
	updates: {
		heading: '更新',
		/** The notice, with the version as `X.Y.Z`. */
		available: (version: string) => `有新版本 ${version} 可用`,
		/** Opens the release page in the browser; `support.opensInBrowser` follows for a screen
		 *  reader. */
		releaseNotes: '更新说明',
		/** Hides the notice until a newer version is released. */
		notNow: '暂不更新',
		/** The one-line question, from the second launch on, until it is answered. */
		ask: '是否每天向 GitHub 查询一次新版本？',
		turnOn: '开启',
		noThanks: '不用了',
		/** The switch in Settings › App. */
		toggle: '检查新版本',
		toggleNote:
			'每天向 GitHub 查询一次，有新版本时会在此处和启动页提示。请求仅包含应用名称和版本号，不会自动下载或安装更新。',
		lastChecked: (when: string) => `上次检查时间为 ${when}`,
		notChecked: '尚未检查'
	},

	/** Captions in Zoom: the toolbar's Zoom button and the dialog it opens. Zoom's own menu
	 *  names (Show Captions, Set up manual captioner) are as the operator's Zoom client prints
	 *  them in this language. */
	zoom: {
		/** The toolbar button's visible label. */
		button: 'Zoom 字幕',
		title: '在 Zoom 中显示字幕',
		/** The toolbar button's accessible name while sharing is on; `state` is one of `state`. */
		buttonLabel: (state: string) => `Zoom 字幕（${state}）`,
		/** Beside the button's status dot, and in its accessible name. */
		state: {
			sharing: '共享中',
			waiting: '等待中',
			refused: '已拒绝',
			unreachable: '无法连接'
		},
		close: '关闭',
		intro:
			'字幕会显示在 Zoom 自带的字幕栏中，参会者可在 Zoom 中开启字幕。仅发送字幕文本，音频采集方式不变。',
		steps: {
			settings: '在 Zoom 网页设置中开启“手动字幕”，并允许第三方服务使用字幕 API 令牌。',
			meeting: '会议中，请主持人或联席主持人依次选择“显示字幕”›“设置手动字幕员”›“复制 API 令牌”。',
			paste: '将令牌粘贴到此处，然后开始共享。'
		},
		/** Opens the setup guide, which is in English, in the browser. */
		guide: '分步设置指南（英文）',
		link: '字幕链接（API 令牌）',
		showLink: '显示链接',
		hideLink: '隐藏链接',
		linkHint: '请像保管密码一样妥善保管此链接。应用关闭后即清除，不会存入设置或配置文件。',
		language: '字幕语言',
		sources: '共享的字幕来源',
		origin: {
			microphone: '现场（麦克风）',
			system: '远端（系统音频）'
		},
		privacy: '开启共享后，即使字幕在本机生成，字幕文本也会发送至 Zoom。',
		/** The status line's live part: it changes with the state, never with a count. */
		status: {
			off: '未共享。',
			sharing: '正在向 Zoom 共享字幕。',
			waiting: 'Zoom 提示会议尚未开始。会议开始后将自动显示字幕。',
			refused: 'Zoom 拒绝了该链接。链接可能已过期，请重新复制 API 令牌。',
			unreachable: '无法连接 Zoom。每次生成新字幕时都会重试。'
		},
		sent: (n: number) => (n === 1 ? '已发送 1 条字幕。' : `已发送 ${n} 条字幕。`),
		dropped: (n: number) =>
			n === 1 ? '有 1 条字幕未能及时送达，已跳过。' : `有 ${n} 条字幕未能及时送达，已跳过。`,
		start: '开始共享',
		stop: '停止共享',
		test: '发送测试字幕',
		/** What the test sends to everyone in the meeting. */
		testCaption: '这是来自三语字幕的测试字幕。',
		/** The overlay's own show/hide, offered here for captioning Zoom only. */
		showOnScreen: '同时在此屏幕上显示字幕',
		showOnScreenNote: '关闭后仅在 Zoom 中显示字幕，浮窗将保持隐藏，直至你重新打开。'
	},

	stage: {
		browserBanner: {
			before: '当前在浏览器中运行，缺少 Tauri 运行环境，操作已禁用。请运行',
			command: 'npm run tauri dev',
			after: '启用音频采集、翻译和字幕功能。'
		},
		view: {
			label: '字幕视图',
			live: '实时字幕',
			transcript: '文字记录'
		},
		onScreen: '当前屏幕字幕',
		newestLast: '最新内容在底部',
		twoSpeakers: '双人对话 · 最新内容在底部',
		origin: {
			microphone: '现场',
			system: '远端',
			demo: '演示'
		},
		originSub: {
			microphone: '麦克风',
			system: '系统音频',
			demo: '示例'
		},
		waitingTranslation: '翻译字幕将显示在这里和字幕浮窗中。',
		waitingSubtitles: '实时字幕将显示在这里和字幕浮窗中。',
		waitingDemo: '演示字幕将显示在这里和字幕浮窗中。'
	},

	preflight: {
		kicker: '启动检查',
		heading: '可以开始了',
		headingBlocked: '开始前请检查',
		intro: '完成所有必选项即可开始，其他项目可选。字幕运行期间，左侧设置会锁定，以防误操作。',
		/** On a check that keeps Start disabled. */
		required: '必选',
		/** Beside the disabled Start button: the one thing it is waiting for. */
		blocked: {
			key: '请先添加 API 密钥',
			keyUnreadable: '无法读取已保存的密钥',
			processor: '请先更换引擎',
			model: '请先下载模型',
			downloading: '正在下载模型…',
			translatingModel: '请选择支持翻译的模型',
			demo: '演示尚未就绪',
			language: '请选择其他字幕语言',
			application: '请先选择应用'
		},

		demoRow: {
			title: '内置演示 · 无需密钥',
			checking: '正在检查内置演示…',
			/** The core names the readiness state; these word it. Kept here rather than in
			 *  `ondevice/mod.rs` so the French interface does not read them in English. */
			ready: '已就绪。可用内置示例字幕演示浮窗，无需麦克风、账号、密钥、语言包或网络连接。',
			checkFailed: '无法检查内置演示。'
		},

		audio: {
			/** Row title: names whatever is being checked. */
			title: {
				microphone: '现场麦克风',
				system: '系统音频',
				both: '音频',
				demo: '演示音频'
			},
			/** What was heard, in the past tense, once a test has confirmed it. */
			heard: {
				microphone: '现场麦克风已采集到声音',
				system: '已采集到系统音频',
				both: '现场麦克风和系统音频均已采集到声音',
				demo: '内置示例已就绪，未启用麦克风'
			},
			/** The same fact in the present tense, while the test is still running. English
			 *  used to reach this by replacing "was" with "is"; that does not survive
			 *  translation, so both tenses are written out. */
			hearing: {
				microphone: '现场麦克风正在接收声音，确认正常后可停止测试',
				system: '正在接收系统音频，确认正常后可停止测试',
				both: '现场麦克风和系统音频均有声音，确认正常后可停止测试',
				demo: '内置示例已就绪，未启用麦克风'
			},
			listening: '正在检测声音，请对着麦克风说话或播放音频',
			silenced: '检测到正在播放音频，但采集到的只有静音。系统可能阻止了本应用录音',
			unchecked: '尚未检查。仅在测试或字幕运行期间检测音频',
			/** Replaces `unchecked` while system capture is set to one application and none is
			 *  usable: Start and Test audio wait for it, and a disabled button says nothing. */
			chooseApplication: '请先在“音频来源”中选择一个应用，再开始',
			test: '测试音频',
			retest: '重新测试',
			stopTest: '停止测试'
		},

		echo: {
			/** With Both sources: a reminder that a call on loudspeakers reaches the room mic
			 *  too, and the switch that leaves out its copy (the source step's `dropMicEcho`). */
			title: '正在使用扬声器？',
			off: '外放通话时，现场麦克风也会收到对方的声音，导致字幕重复。可过滤麦克风收到的通话声。使用耳机时无需开启。',
			on: '将过滤现场麦克风收到的通话声。对方说话时，麦克风字幕会延迟几秒写入文字记录。',
			action: '过滤通话回声'
		},

		overlay: {
			title: '字幕浮窗位置',
			placed: '位置已锁定，字幕将在此处显示',
			unplaced: '尚未设置位置，字幕将默认显示在本屏幕底部中央',
			place: '移动浮窗',
			adjust: '移动浮窗',
			done: '完成',
			placeLabel: '移动浮窗',
			adjustLabel: '移动浮窗',
			doneLabel: '完成浮窗定位'
		},

		cost: {
			title: '使用费用',
			billed: '按服务商实际用量计费',
			free: '应用内置功能，免费使用'
		},

		start: {
			translate: '开始翻译',
			subtitles: '开启字幕',
			demo: '开始字幕演示',
			starting: '正在启动…'
		},
		rehearse: {
			action: '排练',
			hint: '用内置录音测试字幕，无需麦克风。选择云端引擎会产生调用用量。',
			demoHint: '点击“开始字幕演示”即可运行内置演示。'
		},
		privacy: {
			memoryOnly: '保存前，文字记录仅保存在内存中。',
			spoolFailing: '无法写入本地恢复副本。手动保存前，文字记录仅保存在内存中。',
			spooled: '保存前，文字记录保留在内存中，同时在本地暂存一份副本。',
			demo: '内置演示完全在应用内运行。',
			cloud: (vendor: string) => `音频和自定义术语将发送至 ${vendor}。`
		}
	},

	key: {
		title: (name: string) => `${name}密钥`,
		saved: '已保存到 Windows 凭据管理器，仅由 Rust 核心读取',
		desc: {
			before: '密钥保存在 Windows 凭据管理器中，仅供 Rust 核心使用。密钥需有权访问',
			after: '。'
		},
		/** Under the DeepL key field: Voice is not on DeepL's free API. */
		deeplPlan:
			'DeepL Voice 需要 Growth 或更高级别的 DeepL API 付费套餐，不支持以 :fx 结尾的免费 API 密钥。',
		getKey: '获取密钥',
		opensInBrowser: '（在浏览器中打开）',
		placeholder: (name: string) => `粘贴 ${name} API 密钥`,
		save: '保存',
		saving: '正在保存…',
		replace: '替换',
		/** Ask a keychain that refused once more. */
		tryAgain: '重试',
		remove: '移除',
		cancel: '取消',
		/** Asked before Remove deletes a stored key. */
		removePrompt: {
			title: (name: string) => `移除 ${name} 密钥？`,
			body: (name: string) =>
				`将从 Windows 凭据管理器中删除 ${name} 密钥。再次使用此引擎时，需重新粘贴密钥。`,
			confirm: '移除密钥',
			cancel: '保留密钥'
		}
	},

	transcript: {
		heading: '文字记录',
		jumpToLatest: '跳至最新',
		copy: '复制',
		copyRange: '复制范围',
		/** A copy window in minutes; 0 is the whole transcript. */
		copyWindow: (minutes: number) => (minutes ? `最近 ${minutes} 分钟` : '全部记录'),
		copied: (minutes: number) =>
			minutes ? `已复制最近 ${minutes} 分钟的记录。` : '已复制全部记录。',
		inProgress: '正在说话',
		lines: (n: number) => (n === 1 ? '1 行' : `${n} 行`),
		unsaved: '未保存',
		saved: '已保存',
		/** Beside the save badge for as long as background saving keeps failing. */
		recoveryFailing: '恢复副本写入失败',
		historyFailing: '历史记录保存失败',
		saveAs: '另存为…',
		/** During a session: opens the format, Save as and Clear. */
		exportMenu: '导出',
		format: '导出格式',
		plainText: '纯文本',
		includeOriginal: '包含原文',
		markersNeedFormat: '如需保存标记，请选择纯文本、Markdown 或 WebVTT 格式。',
		noTiming: '恢复的文字记录没有时间信息，请保存为纯文本或 Markdown 格式。',
		clear: '清空',
		confirmClear: '放弃未保存的内容？',
		savedTo: '已保存至',
		savedAnnouncement: (path: string) => `文字记录已保存至 ${path}`,
		staleBefore: '上次保存至',
		staleAfter: '后新增的内容尚未保存。',
		longSession: (threshold: number) =>
			`本次文字记录超过 ${threshold} 行后一直未保存。所有内容仍在，请立即保存，以免应用崩溃时丢失。`,
		/** Find in the transcript reader. */
		find: {
			open: '查找',
			field: '在文字记录中查找',
			/** The match count beside the field, and what the status region says. */
			count: (current: number, total: number) =>
				total === 0 ? '无匹配项' : `第 ${current} 项，共 ${total} 项`,
			previous: '上一个匹配项',
			next: '下一个匹配项',
			close: '关闭查找'
		},
		emptyTranslate: '已定稿的译文将汇总在这里，可按所选格式导出。',
		emptySubtitles: '已定稿的字幕将汇总在这里，可按所选格式导出。',
		side: {
			microphone: '现场',
			system: '远端'
		},
		recovery: {
			title: '生成字幕时保留本地恢复副本',
			note: '每隔几秒将已定稿的字幕写入本机，减少应用崩溃或断电造成的损失。副本仅保存在本机，不含音频或 API 密钥。保存或清空记录、关闭此选项时，副本会立即删除。',
			needsDesktop: '仅桌面应用支持此功能，浏览器预览无法写入恢复副本。'
		}
	},

	/** The operator's markers in the transcript: a talk starting, a speaker's name. */
	marker: {
		add: '添加标记',
		addLabel: '在文字记录中添加标记',
		field: '标记文字（可选）',
		placeholder: '第二场报告开始',
		hint: '留空即可插入带编号的分节标记。标记会随文字记录一起保存和导出，不会显示在字幕浮窗中。',
		confirm: '添加',
		cancel: '取消',
		/** A marker left blank, by its number in the document; also what the saved file says. */
		section: (n: number) => `第 ${n} 节`,
		/** Said by the status region once a marker is in. */
		added: (title: string, time: string) => `已在 ${time} 添加标记“${title}”`
	},

	// What the saved file says. Issue #23 puts the transcript's headings in the interface
	// language: an operator working in French is writing a French document, and the file is
	// the part of this app that leaves the machine.
	export: {
		title: '三语字幕文字记录',
		original: '原文',
		origin: {
			microphone: '现场',
			system: '远端'
		}
	},

	prompt: {
		unsaved: {
			title: '关闭前要保存文字记录吗？',
			sessionEnded: '会话已停止，最后的字幕已收齐。',
			markersOnly: '如果直接关闭，文字记录中的标记将丢失。',
			body: (lines: number) =>
				lines === 1
					? '还有 1 行未保存，直接关闭将丢失这行内容。'
					: `还有 ${lines} 行未保存，直接关闭将丢失这些内容。`,
			failed: (error: string) => `保存失败：${error}`,
			save: '保存并关闭',
			saving: '正在保存…',
			discard: '放弃保存并关闭',
			cancel: '取消',
			note: '请选择文字记录的保存位置。选择“取消”可保持应用打开。'
		},
		recovery: {
			title: '要恢复上次会话的文字记录吗？',
			markersOnly: (savedAt: string) => `文字记录中的标记已于 ${savedAt} 保存到本机。`,
			body: (lines: number, savedAt: string) =>
				lines === 1
					? `上次关闭应用时还有 1 行文字记录未保存。这行内容已于 ${savedAt} 暂存到本机，未发送到其他设备。`
					: `上次关闭应用时还有 ${lines} 行文字记录未保存。这些内容已于 ${savedAt} 暂存到本机，未发送到其他设备。`,
			restore: '恢复文字记录',
			delete: '删除记录',
			noteBefore: '无论选择哪一项，都会删除暂存文件',
			noteAfter: '。恢复后，内容会重新显示在文字记录中，仍需手动保存到所选位置。'
		},
		activeSession: {
			title: '正在生成字幕',
			body: (elapsed: string) =>
				`已连续生成字幕 ${elapsed}。关闭窗口会停止会话，应用收到最后的字幕后将退出。`,
			noteBefore: '如需隐藏窗口并继续生成字幕，请选择“最小化到托盘”，或开启',
			noteEmphasis: '关闭窗口后在系统托盘中继续运行',
			noteAfter: '。',
			keep: '继续生成字幕',
			stop: '停止并关闭',
			whisperPending: (seconds: number) =>
				`本地转写还有 ${seconds} 秒音频待处理。关闭时只会再等待几秒，剩余音频将被丢弃，文字记录会不完整。`
		},
		trayHide: {
			title: '三语字幕将在后台继续运行',
			bodyBefore: '你已设置关闭窗口后在系统托盘中继续运行。应用将从任务栏隐藏，',
			bodyRunning: '并继续生成字幕。',
			bodyIdle: '随时可以使用。',
			bodyAfter:
				'应用图标会保留在时钟旁的通知区域。你可以通过图标打开窗口、显示或隐藏字幕浮窗、停止会话或退出应用。',
			noteBefore: '此提示只显示一次。如需更改，可关闭',
			noteEmphasis: '关闭窗口后在系统托盘中继续运行',
			noteAfter: '。',
			hide: '知道了，隐藏到托盘',
			quit: '直接退出'
		},
		/** Asked once for each cloud provider before audio is first sent to it (App Review
		 *  Guideline 5.1.2(i); `aiConsent.ts`). */
		aiConsent: {
			title: (vendor: string) => `要将音频发送给${vendor}吗？`,
			body: (vendor: string) =>
				`音频将发送给${vendor}生成字幕，内容可能包含姓名等个人信息。排练使用示例录音，现场翻译使用所选音源。两种模式均按实际用量计费。`,
			note: '每家服务商只询问一次。千问使用北京接口，音频和自定义术语会发送给百炼。本地转写和内置演示不联网。原版隐私说明见 ',
			send: (vendor: string) => `发送给${vendor}`,
			cancel: '取消'
		}
	},

	overlay: {
		placeholder: (size: number) => `这里将显示两行字幕，字号为 ${size} 像素。`,
		dragToPlace: '拖动调整位置',
		moveMode: '移动模式',
		paused: '字幕浮窗已暂停更新',
		keysLocks: '锁定位置',
		keysCancels: '取消',
		keysNudge: '微调位置',
		keyEnter: 'Enter',
		keyEscape: 'Esc',
		keyArrows: '方向键',
		size: '字号',
		smaller: '缩小字幕',
		larger: '放大字幕',
		snapToBottom: '贴靠底部',
		lock: '锁定位置',
		origin: {
			microphone: '现场',
			system: '远端'
		}
	},

	dictation: {
		action: '听写',
		stopAndCopy: '停止并复制',
		cancel: '取消',
		hint: '对着麦克风说话，停止后文字会复制到剪贴板。听写内容不会显示在字幕浮窗中，也不会加入文字记录。',
		demoHint: '请选择本地或云端引擎进行听写。内置演示不使用麦克风。',
		kicker: '听写',
		listening: '正在听写，请对着麦克风说话，完成后选择“停止并复制”。',
		copied: '已复制到剪贴板，按 Ctrl+V 粘贴',
		nothingHeard: '未检测到语音，未复制任何内容。',
		copyFailed: '无法复制到剪贴板，请手动复制下方文字。',
		copyAgain: '再次复制',
		copiedAgain: '已复制',
		dismiss: '关闭',
		translatingNote: (language: string) => `正在翻译为${language}`
	},

	// One sentence per failure the core can name (`src-tauri/src/errors.rs`). The technical
	// detail is appended in parentheses by `describeError`, so none of these end in a full
	// stop. Keep the ids and the keys in step: `errors.test.ts` reads the Rust file and fails
	// if a failure the core can report has no sentence here.
	error: {
		whisperModel: '无法准备转写模型',
		whisperNoSpace: '磁盘可用空间不足，无法下载此模型',
		whisperSession: '本地转写未能完成，文字记录可能不完整',
		whisperCpu: '此处理器不支持本地转写，请选择其他引擎或使用内置演示',
		deviceEnumeration: 'Windows 无法列出音频设备',
		keychain: 'Windows 凭据管理器拒绝了请求',
		apiKeyFormat: 'API 密钥包含空格或无效字符，未能保存。请从服务商页面重新复制密钥',
		demoUnavailable: '无法加载内置演示',
		sessionStart: '无法启动会话',
		sessionPause: '无法暂停或恢复会话',
		sessionFallback: '无法切换到其他引擎继续处理此音频源',
		audioTestStart: '音频测试无法打开此音频源',
		overlayWindow: '字幕浮窗无响应',
		operatorWindow: '主窗口无响应',
		transcriptWrite: '无法写入文字记录',
		recoveryWrite: '无法写入恢复副本',
		recoveryRead: '无法读取上次会话的恢复副本',
		recoveryDelete: '无法删除恢复副本',
		historyStorage: '无法读取或修改历史记录文件夹',
		/** The window's own, not the core's: a session renamed just after it was deleted. */
		historySessionDeleted: '此会话已删除，无法重命名',
		openLink: 'Windows 无法在浏览器中打开此页面',
		taskFailed: '后台任务意外停止',
		micStream:
			'麦克风已停止传送音频。请前往 Windows 设置 > 系统 > 声音 (ms-settings:sound) 检查连接，然后重试',
		micCapture:
			'麦克风音频采集失败。如访问受限，请前往 Windows 设置 > 隐私和安全性 > 麦克风 (ms-settings:privacy-microphone) 开启权限，然后重新启动会话',
		micNone: '此电脑未连接麦克风。请连接麦克风或选择“系统音频”',
		systemCapture:
			'系统音频采集失败。请前往 Windows 设置 > 系统 > 声音 (ms-settings:sound) 检查所选输出设备，然后重试',
		applicationClosed: '正在生成字幕的应用已关闭。请打开并重新选择该应用，然后重新启动会话',
		outputDisconnected: '当前输出设备已断开连接或关闭。请选择其他输出设备，然后重新启动会话',
		providerRejected: '服务商拒绝连接，请检查 API 密钥和模型访问权限',
		deeplPaidPlan:
			'DeepL Voice 需要付费版 DeepL API 套餐。以 :fx 结尾的免费 API 密钥无法启动语音会话',
		providerStopped: '服务商已结束会话',
		providerReconnecting: '连接已断开，正在重新连接',
		zoomLink: 'Zoom 字幕链接无效。请在会议中选择“设置手动字幕员”，重新复制 API 令牌',
		zoomRefused: 'Zoom 拒绝了字幕链接，链接可能已过期、已撤销或复制不完整。请复制新的 API 令牌',
		zoomNotSharing: '当前未向 Zoom 共享字幕',
		clipboardWrite: '无法将文字复制到剪贴板',
		tipPurchase: 'App Store 未能完成打赏'
	}
};
