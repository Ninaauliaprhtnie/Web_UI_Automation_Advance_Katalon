const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Web UI Automation - Katalon Demo Cura', function () {
    this.timeout(30000);

    let driver;

    const URL = 'https://katalon-demo-cura.herokuapp.com/';
    const VALID_USERNAME = 'John Doe';
    const VALID_PASSWORD = 'ThisIsNotAPassword';

    // HOOK 1: Sebelum seluruh pengujian
    before(async function () {
        console.log('Memulai Automation Test Katalon Demo Cura');
    });

    // HOOK 2: Sebelum setiap pengujian
    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser('chrome')
            .build();

        await driver.get(URL);

        await driver.findElement(By.id('btn-make-appointment')).click();

        await driver.wait(
            until.elementLocated(By.id('txt-username')),
            10000
        );
    });

    // HOOK 3: Setelah setiap pengujian
    afterEach(async function () {
        if (driver) {
            await driver.quit();
            driver = null;
        }
    });

    // HOOK 4: Setelah seluruh pengujian
    after(async function () {
        console.log('Automation Test Katalon Selesai');
    });

    // Fungsi login
    async function login(username, password) {
        await driver.findElement(By.id('txt-username'))
            .sendKeys(username);

        await driver.findElement(By.id('txt-password'))
            .sendKeys(password);

        await driver.findElement(By.id('btn-login')).click();
    }

    // Fungsi memverifikasi login gagal
    async function verifyLoginFailed() {
        const errorMessage = await driver.wait(
            until.elementLocated(By.css('.text-danger')),
            10000
        );

        assert.strictEqual(await errorMessage.isDisplayed(), true);

        const currentUrl = await driver.getCurrentUrl();
        assert.ok(currentUrl.includes('/profile.php#login'));
    }

    // TEST CASE 1
    it('TC01 - Login menggunakan kredensial valid', async function () {
        await login(VALID_USERNAME, VALID_PASSWORD);

        const appointment = await driver.wait(
            until.elementLocated(By.id('btn-book-appointment')),
            10000
        );

        assert.strictEqual(await appointment.isDisplayed(), true);
    });

    // TEST CASE 2
    it('TC02 - Login menggunakan username salah', async function () {
        await login('UsernameSalah', VALID_PASSWORD);
        await verifyLoginFailed();
    });

    // TEST CASE 3
    it('TC03 - Login menggunakan password salah', async function () {
        await login(VALID_USERNAME, 'PasswordSalah');
        await verifyLoginFailed();
    });

    // TEST CASE 4
    it('TC04 - Login dengan username kosong', async function () {
        await login('', VALID_PASSWORD);
        await verifyLoginFailed();
    });

    // TEST CASE 5
    it('TC05 - Login dengan password kosong', async function () {
        await login(VALID_USERNAME, '');
        await verifyLoginFailed();
    });
});