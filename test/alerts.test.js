const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Alerts', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('TC-07: Alert — принять', async function () {
    await driver.get('https://the-internet.herokuapp.com/javascript_alerts');
    await (await driver.wait(until.elementLocated(By.css('button[onclick="jsAlert()"]')), 10000)).click();
    const alert = await driver.wait(until.alertIsPresent(), 10000);
    await alert.accept();
    const result = await driver.wait(until.elementLocated(By.id('result')), 10000);
    const text = await result.getText();
    assert.ok(text.includes('You successfully clicked an alert'));
  });

  it('TC-08: Confirm — принять', async function () {
    await driver.get('https://the-internet.herokuapp.com/javascript_alerts');
    await (await driver.wait(until.elementLocated(By.css('button[onclick="jsConfirm()"]')), 10000)).click();
    const alert = await driver.wait(until.alertIsPresent(), 10000);
    await alert.accept();
    const result = await driver.wait(until.elementLocated(By.id('result')), 10000);
    const text = await result.getText();
    assert.ok(text.includes('You clicked: Ok'));
  });

  it('TC-09: Prompt — ввод текста', async function () {
    await driver.get('https://the-internet.herokuapp.com/javascript_alerts');
    await (await driver.wait(until.elementLocated(By.css('button[onclick="jsPrompt()"]')), 10000)).click();
    const alert = await driver.wait(until.alertIsPresent(), 10000);
    await alert.sendKeys('Selenium');
    await alert.accept();
    const result = await driver.wait(until.elementLocated(By.id('result')), 10000);
    const text = await result.getText();
    assert.ok(text.includes('You entered: Selenium'));
  });
});
