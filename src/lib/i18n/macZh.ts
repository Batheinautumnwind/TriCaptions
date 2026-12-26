import type { MacMessages } from './mac';

export const macZh: MacMessages = {
	usability: {
		silenced:
			'正在播放声音，但未采集到音频。请在“系统设置”>“隐私与安全性”>“录屏与系统录音”中允许“三语字幕”录制，然后重新开始',
		profileHint:
			'将设置、外观和字幕浮窗位置保存在此 Mac 上，不含 API 密钥。请在会话停止时加载配置，开始前核对音频设备并重新选择要采集的应用。',
		profileMissing: '有音频设备不可用，已改用 macOS 默认设备。请在开始前核对。'
	},
	theme: {
		note: '选择“跟随系统”后，应用会按 macOS 的外观设置切换浅色或深色模式。字幕浮窗的配色单独设置。'
	},
	textSize: {
		note: '调整此窗口中的文字大小。字幕浮窗的字号单独设置。'
	},
	keys: {
		ctrl: '⌘',
		control: '⌃',
		alt: '⌥',
		shift: '⇧'
	},
	applications: {
		unsupported:
			'按应用采集音频需要 macOS 14.2 或更高版本。若要采集全部输出音频，请手动选择该模式。',
		hint: '采集所选应用及其辅助进程的音频，包括通知音。选择浏览器时可能会录入多个标签页的声音。Safari 与其他应用共用音频进程，如需采集 Safari 的声音，请选择全部输出音频。',
		empty: '未找到正在运行的应用。请打开应用后刷新。'
	},
	devices: {
		idleFallback: '已保存的音频设备不可用。下次会话将使用 macOS 默认设备。'
	},
	window: {
		minimizeToTray: '隐藏到菜单栏',
		keepRunning: '关闭窗口后在菜单栏中继续运行',
		keepRunningNote:
			'默认关闭，点击关闭按钮即可退出应用。开启后，关闭窗口仍会继续生成字幕。点击菜单栏或程序坞中的应用图标即可重新打开窗口。',
		needsDesktop: '仅桌面版支持，浏览器预览没有菜单栏图标。'
	},
	zoom: {
		privacy: '开启共享后，即使字幕在此 Mac 上生成，字幕文本也会发送至 Zoom。'
	},
	key: {
		saved: '已保存在此 Mac 的钥匙串中',
		desc: {
			before: '密钥仅保存在此 Mac 的钥匙串中。请确认密钥有权调用'
		},
		removePrompt: {
			body: (name: string) =>
				`将从 macOS 钥匙串中删除三语字幕保存的 ${name} 密钥。再次使用此引擎时，需重新粘贴密钥。`
		}
	},
	transcript: {
		recovery: {
			note: '每隔几秒将已定稿的字幕暂存到此 Mac，以便在应用崩溃或断电后恢复。副本仅保存在本机，不含音频或 API 密钥。保存或清空记录、关闭此选项时，副本都会立即删除。'
		}
	},
	prompt: {
		recovery: {
			body: (lines: number, savedAt: string) =>
				lines === 1
					? `应用关闭时有 1 行字幕尚未保存。该行已于 ${savedAt} 暂存，副本仅保留在此 Mac 上。`
					: `应用关闭时有 ${lines} 行字幕尚未保存。这些字幕已于 ${savedAt} 暂存，副本仅保留在此 Mac 上。`
		},
		activeSession: {
			noteBefore: '如需隐藏窗口并继续生成字幕，请选择“隐藏到菜单栏”，或开启',
			noteEmphasis: '关闭窗口后在菜单栏中继续运行'
		},
		trayHide: {
			bodyBefore: '你已设置关闭窗口后在菜单栏中继续运行。应用将隐藏窗口，',
			bodyAfter:
				'应用图标会保留在屏幕右上角的菜单栏中。你可以通过该图标打开窗口、显示或隐藏字幕浮窗、停止会话或退出应用。点击程序坞中的应用图标也可重新打开窗口。',
			noteEmphasis: '关闭窗口后在菜单栏中继续运行',
			hide: '知道了，隐藏到菜单栏'
		}
	},
	preflight: {
		audio: {
			silenced:
				'正在播放声音，但未采集到音频。请在“系统设置”>“隐私与安全性”>“录屏与系统录音”中允许“三语字幕”录制，然后重新开始'
		}
	},
	dictation: {
		copied: '已复制到剪贴板，按 ⌘V 粘贴'
	},
	error: {
		deviceEnumeration: 'macOS 无法列出音频设备',
		keychain: 'macOS 钥匙串拒绝了请求',
		openLink: 'macOS 无法在浏览器中打开此页面',
		micStream: '麦克风已停止传输音频。请在“系统设置”>“声音”中检查连接，然后重试',
		micCapture:
			'麦克风采集失败。若没有权限，请在“系统设置”>“隐私与安全性”>“麦克风”中允许“三语字幕”访问，然后重新开始',
		micNone: '此 Mac 未连接麦克风。请连接麦克风或选择“系统音频”',
		systemCapture:
			'系统音频采集失败。若没有权限，请在“系统设置”>“隐私与安全性”>“录屏与系统录音”中允许“三语字幕”录制。请在“系统设置”>“声音”中检查所选输出设备，然后重试'
	}
};
