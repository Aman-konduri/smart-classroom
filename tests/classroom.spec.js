import { test, expect } from "@playwright/test";
test("teacher workflow from protected route to logout", async ({ page }) => {
  const button = (name) => page.getByRole("button", { name, exact: true });
  const visit = async (name) => {
    if (page.viewportSize().width < 1031)
      await button("Open navigation").click();
    await page.getByRole("link", { name, exact: true }).click();
    await expect(page.locator("main h1")).toBeVisible();
    expect(
      await page
        .locator("body")
        .evaluate((el) => el.scrollWidth <= window.innerWidth),
    ).toBeTruthy();
  };
  await page.goto("/attendance");
  await expect(page).toHaveURL(/login$/);
  await button("Use Demo Credentials").click();
  await button("Sign In").click();
  await expect(page).toHaveURL(/attendance$/);
  await page.getByLabel("Search students").fill("Aarav");
  const download = page.waitForEvent("download");
  await button("Export CSV").click();
  expect((await download).suggestedFilename()).toContain(".csv");
  await visit("Energy");
  await button("Month").click();
  await expect(page.getByText("Weekly comparison")).toBeVisible();
  await visit("Notices");
  await button("Create notice").click();
  await page.getByLabel("Title").fill("Class update");
  await page.getByLabel("Message").fill("New schedule");
  await button("Save notice").click();
  await button("Pin Class update").click();
  await button("Delete Class update").click();
  await button("Delete").click();
  await visit("Control");
  await button("All OFF").click();
  await expect(page.getByRole("switch", { name: "Fan 1" })).not.toBeChecked();
  await visit("Overview");
  await page.reload();
  await expect(page.getByText("Classroom overview")).toBeVisible();
  await visit("Settings");
  await page.getByLabel("Classroom name").fill("Seminar Hall");
  await button("Save changes").click();
  await expect(page.getByText("Settings saved")).toBeVisible();
  await button("Log out").click();
  await expect(page).toHaveURL(/login$/);
});
