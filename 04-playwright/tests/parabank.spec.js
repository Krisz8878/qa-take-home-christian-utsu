const { test, expect, newUser } = require('./fixtures');

test('a new user can register', async ({ page, registerPage }) => {
  const user = newUser();
  await registerPage.register(user);
  await expect(page.getByRole('heading', { name: `Welcome ${user.username}` })).toBeVisible();
});

test('login with a wrong password shows an error', async ({ page, user, loginPage }) => {
  await page.getByRole('link', { name: 'Log Out' }).click();
  await loginPage.login(user.username, 'WrongPass!');
  await expect(page.getByText('The username and password could not be verified.'),
    'a wrong password must be refused').toBeVisible();
});

test('a new Savings account appears in Accounts Overview', async ({ user, accountsPage }) => {
  const id = await accountsPage.openSavings();
  await accountsPage.goto();
  await expect(accountsPage.row(id), 'new account should be listed').toBeVisible();
});

test('transfer between own accounts updates both balances', async ({ page, user, accountsPage, transferPage }) => {
  await accountsPage.goto();
  const fromId = await accountsPage.firstAccountId();
  const toId = await accountsPage.openSavings();

  await accountsPage.goto();
  const fromBefore = await accountsPage.balance(fromId);
  const toBefore = await accountsPage.balance(toId);

  await transferPage.transfer(5, fromId, toId);
  await expect(page.getByRole('heading', { name: 'Transfer Complete!' })).toBeVisible();

  await accountsPage.goto();
  await expect.poll(() => accountsPage.balance(fromId), { message: 'source should drop by 5' })
    .toBeCloseTo(fromBefore - 5, 2);
  await expect.poll(() => accountsPage.balance(toId), { message: 'destination should rise by 5' })
    .toBeCloseTo(toBefore + 5, 2);
});
