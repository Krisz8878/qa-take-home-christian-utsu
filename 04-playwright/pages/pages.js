const { expect } = require('@playwright/test');

// ParaBank inputs have no <label>. The register form is located by table row text;
// the few remaining fields have only a name or id to hold on to.
class RegisterPage {
  constructor(page) { this.page = page; }
  field(label) {
    return this.page.getByRole('row', { name: new RegExp(`^${label}`) }).getByRole('textbox')
      .or(this.page.getByRole('row', { name: new RegExp(`^${label}`) }).locator('input[type="password"]'));
  }
  async register(user) {
    await this.page.goto('register.htm');
    const values = {
      'First Name': 'Test', 'Last Name': 'User', 'Address': '1 Test Street', 'City': 'Abuja',
      'State': 'FCT', 'Zip Code': '900001', 'Phone': '08000000000', 'SSN': '000000',
      'Username': user.username, 'Password': user.password, 'Confirm': user.password,
    };
    for (const [label, value] of Object.entries(values)) await this.field(label).fill(value);
    await this.page.getByRole('button', { name: 'Register' }).click();
    await expect(this.page.getByText('Your account was created successfully')).toBeVisible();
  }
}

class LoginPage {
  constructor(page) { this.page = page; }
  async login(username, password) {
    await this.page.goto('index.htm');
    await this.page.locator('input[name="username"]').fill(username);
    await this.page.locator('input[name="password"]').fill(password);
    await this.page.getByRole('button', { name: 'Log In' }).click();
  }
}

class AccountsPage {
  constructor(page) { this.page = page; }
  async goto() { await this.page.goto('overview.htm'); }
  row(id) { return this.page.getByRole('row').filter({ has: this.page.getByRole('link', { name: id, exact: true }) }); }
  balanceCell(id) { return this.row(id).getByRole('cell').nth(1); }
  async firstAccountId() {
    const link = this.page.locator('#accountTable tbody a').first();
    await expect(link).toBeVisible();
    return (await link.innerText()).trim();
  }
  async balance(id) {
    await expect(this.balanceCell(id)).toHaveText(/\$/);
    return Number((await this.balanceCell(id).innerText()).replace(/[$,]/g, ''));
  }
  async openSavings() {
    await this.page.goto('openaccount.htm');
    await this.page.locator('#type').selectOption({ label: 'SAVINGS' });
    await expect(this.page.locator('#fromAccountId option').first()).toBeAttached();
    await this.page.getByRole('button', { name: 'Open New Account' }).click();
    await expect(this.page.getByText('Congratulations, your account is now open.')).toBeVisible();
    return (await this.page.locator('#newAccountId').innerText()).trim();
  }
}

class TransferPage {
  constructor(page) { this.page = page; }
  async transfer(amount, fromId, toId) {
    await this.page.goto('transfer.htm');
    await expect(this.page.locator(`#toAccountId option[value="${toId}"]`)).toBeAttached();
    await this.page.locator('#amount').fill(String(amount));
    await this.page.locator('#fromAccountId').selectOption(fromId);
    await this.page.locator('#toAccountId').selectOption(toId);
    await this.page.getByRole('button', { name: 'Transfer' }).click();
  }
}

module.exports = { RegisterPage, LoginPage, AccountsPage, TransferPage };
