import {chromium} from './app-b/node_modules/playwright/index.mjs';
import {mkdir} from 'node:fs/promises';

await mkdir('screenshots', {recursive: true});
const browser = await chromium.launch({headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'});
for (const [name, port] of [['A', 5190], ['B', 5290]]) {
  const page = await browser.newPage({viewport: {width: 1100, height: 720}, deviceScaleFactor: 1});
  await page.goto(`http://localhost:${port}`);
  await page.getByRole('button', {name: 'Phòng họp', exact: true}).click();
  await page.getByText('Phòng Sen').waitFor();
  await page.screenshot({path: `screenshots/${name}-rooms.png`});
  const roomCount = await page.getByRole('button', {name: 'Đặt phòng này'}).count();
  await page.getByRole('button', {name: 'Đặt phòng này'}).first().click();
  await page.locator('select option').first().waitFor({state: 'attached'});
  const selected = await page.locator('select').inputValue();
  await page.getByRole('button', {name: 'Lịch của tôi', exact: true}).click();
  await page.getByText('Họp nhóm tuần').waitFor();
  await page.screenshot({path: `screenshots/${name}-my-bookings.png`});
  const before = await page.getByRole('button', {name: 'Hủy lịch'}).count();
  if (name === 'B') {
    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', {name: 'Hủy lịch'}).first().click();
    const afterDismiss = await page.getByRole('button', {name: 'Hủy lịch'}).count();
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', {name: 'Hủy lịch'}).first().click();
    await page.getByText('Đã hủy', {exact: true}).first().waitFor();
    await page.reload();
    await page.getByRole('button', {name: 'Lịch của tôi', exact: true}).click();
    const afterReload = await page.getByText('Đã hủy', {exact: true}).count();
    console.log(JSON.stringify({name, roomCount, selected, before, afterDismiss, afterReload}));
  } else {
    await page.getByRole('button', {name: 'Hủy lịch'}).first().click();
    await page.reload();
    await page.getByRole('button', {name: 'Lịch của tôi', exact: true}).click();
    await page.getByText('Demo cho khách').waitFor();
    const afterReload = await page.getByRole('button', {name: 'Hủy lịch'}).count();
    console.log(JSON.stringify({name, roomCount, selected, before, afterReload}));
  }
  await page.close();
}
await browser.close();
