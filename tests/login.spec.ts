import { test, expect } from "./fixtures";
import { users } from "../test-data/credentials";

test("Erfolgreicher Login", async ({ loginPage, page }) => {
    await loginPage.open();

    await loginPage.login(
        users.standard.username,
        users.standard.password
    );

    await expect(page).toHaveURL(/inventory/);
});

test("Anmeldung mit gesperrtem Benutzer", async ({ loginPage }) => {
    await loginPage.open();

    await loginPage.login(
        users.locked.username,
        users.locked.password
    );

    expect(await loginPage.getErrorMessage()).toContain(
        "Epic sadface: Sorry, this user has been locked out."
    );
});