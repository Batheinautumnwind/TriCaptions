import type { StartOptions } from '../types';

/** A local, single-language subtitle session, independent of the first-run cloud setup. */
export const WHISPER_SETUP: StartOptions = {
	source: 'microphone',
	mode: 'transcribe',
	targetLanguage: 'en',
	provider: 'whisper',
	whisperModel: 'base',
	spokenLanguage: null,
	micDeviceName: null
};
