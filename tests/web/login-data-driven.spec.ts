/**
 * Test Case: Data-driven customer login
 *
 * Tags: @master @regression @web @datadriven
 */
import { test, expect } from "../../fixtures/pageFixtures";
import { DataProvider } from "../../utils/DataReader";
import { RandomDataUtil } from "../../utils/dataGenerator";

interface LoginData {
    testName?: string;
    TestName?: string;
    email: string;
    password: string;
    expected: "success" | "failure";
}

const loginData = DataProvider.readJson("./testdata/opencart_logindata.json") as LoginData[];

for (const [index, data] of loginData.entries()) {
    const testName = data.testName ?? data.TestName ?? `Login row ${index + 1}`;
    const email = data.email.trim() === "{{unique}}"
        ? RandomDataUtil.generateOpenCartCustomer().email
        : data.email.trim();
    const password = data.password.trim();

    test(`${testName} - data row ${index + 1} @master @regression @web @datadriven`, async ({ homePage, loginPage, accountPage, page }) => {
        if (data.expected === "success" && data.email.trim() === "{{unique}}") {
            const customer = {
                ...RandomDataUtil.generateOpenCartCustomer(),
                email,
                password,
            };
            const registerPage = await homePage.openRegistration();
            const createdAccount = await registerPage.register(customer);
            expect(await createdAccount.isRegistrationSuccessVisible()).toBeTruthy();
            const logoutPage = await homePage.logout();
            await logoutPage.continueAfterLogout();
        }

        await test.step("1) Open login and submit row credentials", async () => {
            const login = await homePage.openLogin();
            expect(await login.isLoginPageVisible()).toBeTruthy();
            await login.login(email, password);
        });

        await test.step("2) Validate the expected authentication outcome", async () => {
            if (data.expected === "success") {
                expect(await accountPage.isAccountDashboardVisible()).toBeTruthy();
                return;
            }

            const requiredValidation = await loginPage.hasRequiredFieldValidation();
            if (requiredValidation) {
                expect(requiredValidation).toBeTruthy();
            } else if (!email || !password) {
                expect(await loginPage.isLoginPageVisible()).toBeTruthy();
                expect(await loginPage.isEmailEmpty()).toBe(!email);
                expect(await loginPage.isPasswordEmpty()).toBe(!password);
            } else {
                expect(await loginPage.hasAuthenticationWarning(
                    "No match for E-Mail Address and/or Password."
                )).toBeTruthy();
            }
            await expect(page).not.toHaveURL(/customer_token=/);
        });

        console.log(`✅ Validated login data row ${index + 1}: ${testName}`);
    });
}
