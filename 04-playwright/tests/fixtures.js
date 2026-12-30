const base = require('@playwright/test');
const { RegisterPage, LoginPage, AccountsPage, TransferPage } = require('../pages/pages');

const newUser = () => ({
  username: `pw${Date.now()}${Math.floor(Math.random() * 1000)}`,
  password: 'FakePass123!',
});

exports.newUser = newUser;
exports.expect = base.expect;
exports.test = base.test.extend({
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  accountsPage: async ({ page }, use) => use(new AccountsPage(page)),
  transferPage: async ({ page }, use) => use(new TransferPage(page)),
  // A freshly registered, logged-in user, so no test depends on another.
  user: async ({ registerPage }, use) => {
    const user = newUser();
    await registerPage.register(user);
    await use(user);
  },
});
