import {chromium} from './app-b/node_modules/playwright/index.mjs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const browser = await chromium.launch({headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const page = await browser.newPage({viewport: {width: 1600, height: 900}, deviceScaleFactor: 1});
await page.goto(pathToFileURL(resolve('screenshots/side-by-side.html')).href);
await page.locator('img').last().waitFor();
await page.screenshot({path: 'screenshots/side-by-side.png', fullPage: true});
await browser.close();
