import { expect, test } from '@playwright/test';
import { FakeCore } from './fakeCore';

test('fresh Chinese UI starts with automatic ZH/EN and Japanese, without a cloud request', async ({
	page
}) => {
	await FakeCore.install(page);
	await page.goto('/');
	await expect(page.getByText('中英自动互译＋日语 · 千问云端', { exact: true })).toBeVisible();
	await expect(page.getByRole('button', { name: /千问实时翻译（北京）/ })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await expect(page.getByRole('button', { name: /现场麦克风/ }).first()).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await expect(page.getByRole('combobox', { name: '字幕语言', exact: true })).toHaveValue(
		/EN.*英语/
	);
	await expect(page.getByRole('combobox', { name: '第二种字幕语言', exact: true })).toHaveValue(
		/JA.*日语/
	);
});
