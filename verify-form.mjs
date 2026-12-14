import {chromium} from './app-b/node_modules/playwright/index.mjs';
const browser = await chromium.launch({headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'});
for (const [name, port] of [['A', 5190], ['B', 5290]]) {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${port}`);
  await page.getByLabel('Nội dung').fill(`Kiểm thử form ${name}`);
  await page.getByLabel('Ngày').fill('2027-03-10');
  await page.getByRole('button', {name: 'Đặt phòng', exact: true}).last().click();
  await page.getByText('Đã đặt phòng', {exact: true}).waitFor();
  console.log(`${name}: form đặt phòng thành công`);
  await page.close();
}
await browser.close();
