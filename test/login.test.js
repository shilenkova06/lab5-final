const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Login', function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function () {
    await driver.quit();
  });

  it('TC-01: открытие страницы логина', async function () {
    await driver.get('https://the-internet.herokuapp.com/login');
    const header = await driver.findElement(By.css('h2')).getText();
    assert.ok(header.includes('Login Page'));
  });

  it('TC-02: успешный вход', async function () {
    await driver.get('https://the-internet.herokuapp.com/login');
    const username = await driver.wait(until.elementLocated(By.id('username')), 10000);
    await username.sendKeys('tomsmith');
    const password = await driver.wait(until.elementLocated(By.id('password')), 10000);
    await password.sendKeys('SuperSecretPassword!');
    const submit = await driver.wait(until.elementLocated(By.css('button[type="submit"]')), 10000);
    await submit.click();
    const flash = await driver.wait(until.elementLocated(By.id('flash')), 10000);
    const text = await flash.getText();
    assert.ok(text.includes('You logged into a secure area!'));
  });

  it('TC-03: пустой пароль', async function () {
    await driver.get('https://the-internet.herokuapp.com/login');
    await (await driver.wait(until.elementLocated(By.id('username')), 10000)).sendKeys('tomsmith');
    await (await driver.wait(until.elementLocated(By.css('button[type="submit"]')), 10000)).click();
    await driver.sleep(1000);
    const url = await driver.getCurrentUrl();
    assert.ok(url.includes('/login'));
  });

  it('TC-04: пустое имя пользователя', async function () {
    await driver.get('https://the-internet.herokuapp.com/login');
    const password = await driver.wait(until.elementLocated(By.id('password')), 10000);
    await password.sendKeys('SuperSecretPassword!');
    const submit = await driver.wait(until.elementLocated(By.css('button[type="submit"]')), 10000);
    await submit.click();
    // При пустом username форма не отправляется — остаёмся на /login
    await driver.sleep(1000);
    const url = await driver.getCurrentUrl();
    assert.ok(url.includes('/login'));
  });
});
