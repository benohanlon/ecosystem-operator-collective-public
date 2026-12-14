// Run with Playwright and Chromium. The static page needs neither at runtime.
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const { join } = require('node:path');
const { writeFileSync } = require('node:fs');
const root = join(__dirname, '..');

async function build() {
  const browser = await chromium.launch({executablePath: process.env.CHROME_PATH || undefined});
  try {
    const page = await browser.newPage();
    await page.emulateMedia({media:'print'});
    await page.goto(pathToFileURL(join(root, 'resume/index.html')).href);
    await page.evaluate(async () => {
      await document.fonts.ready;
      if (!document.styleSheets.length || document.fonts.size < 3 ||
          [...document.fonts].some(font => font.status !== 'loaded')) {
        throw Error('Check the local stylesheet and all three Source Sans Pro files.');
      }
      if (document.querySelector('nav').getBoundingClientRect().height) {
        throw Error('Print styles missing');
      }
    });
    const pdf = await page.pdf({preferCSSPageSize:true, printBackground:true, tagged:true});
    const count = (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
    if (count !== 2) throw Error('Expected two pages, got ' + count + '. Review the page breaks.');
    writeFileSync(join(root, 'resume.pdf'), pdf);
    console.log('Generated resume.pdf (2 pages). Check the rendered pages and reading order before publication.');
  } finally {
    await browser.close();
  }
}
build().catch(error => { console.error(error); process.exitCode = 1; });
