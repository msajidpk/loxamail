import { test, expect } from "@playwright/test";

test("homepage domain search checks availability and carries a selected domain to checkout", async ({ page }) => {
  const search = page.waitForRequest((request) =>
    new URL(request.url()).pathname === "/api/domains/search" &&
    new URL(request.url()).searchParams.get("domain") === "loxatest-example.com"
  );
  await page.route("**/api/domains/search?*", (route) => route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({
      results: [
        { domain: "loxatest-example.com", tld: ".com", available: true, status: "available", price: { pkr: 4500, usd: 16 } },
        { domain: "loxatest-example.net", tld: ".net", available: false, status: "regthroughothers", price: null },
      ],
    }),
  }));
  await page.goto("/");
  const form = page.getByRole("form", { name: "Domain availability search" });
  await form.getByRole("textbox", { name: "Domain name" }).fill("loxatest-example.com");
  await form.getByRole("button", { name: "Search", exact: true }).click();
  await search;
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByText("loxatest-example.net", { exact: true })).toBeVisible();
  await expect(page.getByText("Taken", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await expect(page.getByText("Your cart")).toBeVisible();
  await expect(page.getByRole("link", { name: "Continue", exact: true })).toHaveAttribute("href", "/domains/register");
  // Never place a real registration or order. The API is mocked.
});

test("homepage domain search displays registrar errors without navigating away", async ({ page }) => {
  await page.route("**/api/domains/search?*", (route) => route.fulfill({
    status: 502,
    contentType: "application/json",
    body: JSON.stringify({ error: "Availability temporarily unavailable" }),
  }));
  await page.goto("/");
  const form = page.getByRole("form", { name: "Domain availability search" });
  await form.getByRole("textbox", { name: "Domain name" }).fill("example.com");
  await form.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page.getByRole("alert")).toHaveText("Availability temporarily unavailable");
  await expect(page).toHaveURL(/\/$/);
});
