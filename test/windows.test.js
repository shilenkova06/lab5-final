const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Dropdown', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('TC-05: открытие новой вкладки', async function () {
    await driver.get('https://the-internet.herokuapp.com/windows');
    const originalHandle = await driver.getWindowHandle();
    const link = await driver.wait(until.elementLocated(By.linkText('Click Here')), 10000);
    await link.click();
    await driver.wait(async () => (await driver.getAllWindowHandles()).length === 2, 10000);
    const handles = await driver.getAllWindowHandles();
    for (const handle of handles) {
      if (handle !== originalHandle) {
        await driver.switchTo().window(handle);
        break;
      }
    }
    const title = await driver.getTitle();
    assert.strictEqual(title, 'New Window');
  });

  it('TC-06: выбор опции в Dropdown', async function () {
    await driver.get('https://the-internet.herokuapp.com/dropdown');
    const select = await driver.wait(until.elementLocated(By.id('dropdown')), 10000);
    const option = await select.findElement(By.css('option[value="1"]'));
    await option.click();
    const value = await select.getAttribute('value');
    assert.strictEqual(value, '1');
  });
});
