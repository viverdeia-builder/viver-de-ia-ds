import { expect, test } from '@playwright/test';

const signatures = ['ai-solvers', 'ai-solver', 'movimento', 'simbolo', 'rafael-milagre', 'viver-de-ia'];
const inks = ['navy', 'branco', 'preto'];

// Os projetos desktop e mobile do Playwright executam a mesma matriz.
for (const theme of ['light', 'dark']) {
  test(`AI Solvers · prévia, teclado e arquivos em cada combinação · ${theme}`, async ({ page }) => {
    await page.addInitScript((value) => localStorage.setItem('via-theme', value), theme);
    await page.goto('/ai-solvers');
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

    const signs = page.locator('button[data-sign][aria-pressed]');
    const colors = page.locator('button[data-ink][aria-pressed]');
    const preview = page.locator('.vds-as-preview img');
    const files = page.locator('.vds-as-files a');
    await expect(signs).toHaveCount(signatures.length);
    await expect(colors).toHaveCount(inks.length);
    await expect(files).toHaveCount(2);
    await page.evaluate(() => document.fonts.ready);

    for (const group of [signs, colors]) {
      await group.first().focus();
      await page.keyboard.press('Tab');
      await expect(group.nth(1)).toBeFocused();
      await page.keyboard.press('Space');
      await expect(group.nth(1)).toHaveAttribute('aria-pressed', 'true');
      await expect(group.nth(1)).toBeFocused();
    }

    for (const sign of signatures) {
      await page.locator(`button[data-sign="${sign}"]`).click();
      for (const ink of inks) {
        await test.step(`${sign} · ${ink}`, async () => {
          await page.locator(`button[data-ink="${ink}"]`).click();
          await expect(page.locator('button[data-sign][aria-pressed="true"]')).toHaveAttribute('data-sign', sign);
          await expect(page.locator('button[data-ink][aria-pressed="true"]')).toHaveAttribute('data-ink', ink);

          const stem = `/ai-solvers/${sign}${ink === 'navy' ? '' : '-' + ink}`;
          await expect(preview).toHaveAttribute('src', new RegExp(`^${stem}\\.(svg|png)$`));
          await expect(preview).toBeVisible();
          const decoded = await preview.evaluate(async (img: HTMLImageElement) => {
            await img.decode();
            return img.naturalWidth > 0 && img.naturalHeight > 0;
          });
          expect(decoded).toBe(true);

          for (const ext of ['svg', 'png']) {
            const link = page.locator(`.vds-as-files a[href="${stem}.${ext}"][download]`);
            await expect(link).toBeVisible();
          }
          const overflow = await page.evaluate(() => {
            const root = document.documentElement;
            return root.scrollWidth - root.clientWidth;
          });
          expect(overflow, 'A página não pode rolar na horizontal').toBeLessThanOrEqual(0);
        });
      }
    }
  });
}

test('Editor · texto, validação e PNG nos três formatos', async ({ page }) => {
  await page.goto('/ai-solvers/modelos.html');
  const save = page.getByRole('button', { name: 'Baixar PNG' });
  await expect(save).toBeEnabled();
  for (const [slug, w, h] of [['post', 1080, 1350], ['story', 1080, 1920], ['palco', 1920, 1080]] as const) {
    await page.getByLabel('Formato').selectOption(slug);
    await page.locator('#title').fill('Quem voltou\na usar?');
    const file = page.waitForEvent('download');
    await save.click();
    const download = await file;
    expect(download.suggestedFilename()).toBe('ai-solvers-' + slug + '.png');
    const stream = await download.createReadStream();
    const parts: Buffer[] = [];
    for await (const chunk of stream) parts.push(chunk);
    const bytes = Buffer.concat(parts);
    expect(bytes.subarray(1, 4).toString()).toBe('PNG');
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([w, h]);
    await page.locator('#title').fill('quatro\nlinhas\nnão\ncabem');
    await expect(save).toBeDisabled();
    await page.getByRole('button', { name: 'Restaurar título original' }).click();
    await expect(save).toBeEnabled();
  }
});
