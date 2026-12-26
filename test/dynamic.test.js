const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Dynamic Loading', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('TC-10: динамическая загрузка — ждём Hello World!', async function () {
    await driver.get('https://the-internet.herokuapp.com/dynamic_loading/1');
    await (await driver.wait(until.elementLocated(By.css('#start button')), 10000)).click();
    await driver.wait(async () => {
      const el = await driver.findElement(By.css('#finish h4'));
      const text = await el.getText();
      return text.trim() === 'Hello World!';
    }, 10000);
    const el = await driver.findElement(By.css('#finish h4'));
    const text = await el.getText();
    assert.strictEqual(text.trim(), 'Hello World!');
  });
});
