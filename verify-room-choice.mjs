import {chromium} from './app-b/node_modules/playwright/index.mjs';
const browser = await chromium.launch({headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'});
for (const [name, port] of [['A', 5190], ['B', 5290]]) {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${port}`);
  await page.getByRole('button', {name: 'Phòng họp', exact: true}).click();
  await page.getByRole('button', {name: 'Đặt phòng này'}).nth(1).click();
  await page.locator('select option').first().waitFor({state: 'attached'});
  console.log(`${name}: chọn Phòng Trúc -> roomId ${await page.locator('select').inputValue()}`);
  await page.close();
}
await browser.close();
