import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { get } from 'svelte/store';
import SettingsDialog from './SettingsDialog.svelte';
import { setLocale, LOCALE_KEY } from './i18n';
import { TEXT_SIZE_KEY, textSize } from './textSize';

afterEach(() => {
	cleanup();
	textSize.set(100);
	setLocale('en');
});

it('changes the interface to Simplified Chinese and remembers the choice', async () => {
	setLocale('en');
	const view = render(SettingsDialog, {
		props: { browserMode: true, tab: 'app', onHideWindow: vi.fn(), onClose: vi.fn() }
	});
	await fireEvent.click(view.getByRole('button', { name: /简体中文/ }));
	expect(view.getByRole('group', { name: '界面语言' })).toBeInTheDocument();
	expect(document.documentElement.lang).toBe('zh-CN');
	expect(localStorage.getItem(LOCALE_KEY)).toBe('zh');
	expect(view.getByRole('combobox', { name: '文字大小' })).toHaveValue('100');
});

// Focus starts on the selected tab, where the arrows move between tabs and Tab reaches the content.
it('opens with focus on the selected tab, not the corner Close', () => {
	setLocale('en');
	const view = render(SettingsDialog, {
		props: { browserMode: true, tab: 'app', onHideWindow: vi.fn(), onClose: vi.fn() }
	});
	const app = view.getByRole('tab', { name: 'App' });
	expect(app).toHaveAttribute('aria-selected', 'true');
	expect(app).toHaveFocus();
});

// Issue #283: the operator window's own text size, a percentage of the system's. 100% is the
// default and is marked as such, rather than a separate "System" entry that would draw the
// same window; each choice is written the way the interface language writes a percentage.
it('offers the Text size choices and keeps the one picked', async () => {
	setLocale('en');
	const view = render(SettingsDialog, {
		props: { browserMode: true, tab: 'app', onHideWindow: vi.fn(), onClose: vi.fn() }
	});
	const select = view.getByRole('combobox', { name: 'Text size' });
	expect(select).toHaveAccessibleDescription(/on top of the text size set in Windows/);
	expect([...select.querySelectorAll('option')].map((o) => o.textContent?.trim())).toEqual([
		'90%',
		'100% (default)',
		'115%',
		'130%',
		'150%'
	]);
	expect(select).toHaveValue('100');

	await fireEvent.change(select, { target: { value: '130' } });
	expect(get(textSize)).toBe(130);
	expect(localStorage.getItem(TEXT_SIZE_KEY)).toBe('130');
});

it('writes the Text size percentages as French does', () => {
	setLocale('fr');
	const view = render(SettingsDialog, {
		props: { browserMode: true, tab: 'app', onHideWindow: vi.fn(), onClose: vi.fn() }
	});
	const select = view.getByRole('combobox', { name: 'Taille du texte' });
	// A no-break space before the sign, narrow or not depending on the engine's ICU data.
	expect(select.querySelector('option')?.textContent?.trim()).toMatch(/^90[  ]%$/);
});
