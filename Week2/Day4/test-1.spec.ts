import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('carrybag');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).press('Enter');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'No thanks' }).click();
  await page.locator('.s-widget-container.s-spacing-small.s-widget-container-height-small.celwidget.slot\\=MAIN.template\\=SEARCH_RESULTS.widgetId\\=search-results_3 > div > .rush-component.s-featured-result-item > span > .puis-card-container > .a-section.a-spacing-base > .s-product-image-container > .s-image-padding > .rush-component > .a-link-normal').click();
  const page1 = await page1Promise;
  await page1.goto('https://www.amazon.in/HRX-Zanzibar-Haileys-Polypropylene-Suitcase/dp/B0HLQ4YQCJ/ref=sr_1_3_sspa?crid=BM54J95XYQEQ&dib=eyJ2IjoiMSJ9.3C5jYwdFiJgW7C5kSRglisKw3Krk_3cKBejgGRYfV8eqacKs2weIQiuEEjM_xqYcSfqFD-pCCARYSOWEA5xKBZDYuvOgkUzOpeEp_08NVBrjo1rccnpUBTvgjYG2vN-5B57nLPqayMYIeZr5R8wG9Xqso5gVDellkwd-p-mmCNMDmbiFOO10KZRFQyGcUf1wYKymAHS3jiugiUnqSH2yAeSasSf3UTXCS3PjYp9H0W7YlbeG_1AaHZbpXCnLuG8wH7jM-MBVNGuOTaMWAGJ8jnxf4SBxq0qIFXoMuPBsY5g.C7gw25fEGIT129luFLCDF7vg6AFi6jNyLrDH4odI62o&dib_tag=se&keywords=carry%2Bbag&qid=1796276959&sprefix=carrybag%2Caps%2C396&sr=8-3-spons&aref=q2WOU5f9Pk&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1');
  await page1.getByRole('button', { name: 'Add to cart', exact: true }).click();
  await page1.getByRole('button', { name: 'No thanks' }).click();
});