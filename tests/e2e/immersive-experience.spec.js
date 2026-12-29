import { expect, test } from "@playwright/test";

const homeHeading = "Transforming Businesses with AI Intelligence";
const requestHeading = "Tell us about your business challenge.";

async function openHome(page) {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: homeHeading })).toBeVisible();
}

test("keeps the consultation artwork transparent and animated in 3D", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openHome(page);

  const art = page.locator(".consultation-art");
  const styles = await art.evaluate((element) => {
    const computed = getComputedStyle(element);
    return {
      animationName: computed.animationName,
      backgroundColor: computed.backgroundColor,
      boxShadow: computed.boxShadow,
      rotate: computed.rotate
    };
  });
  expect(styles.animationName).toContain("consultation-art-idle-3d");
  expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
  expect(styles.boxShadow).toBe("none");

  const image = page.locator(".consultation-image");
  await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0)).toBe(true);
  const backgroundAlpha = await image.evaluate((element) => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 360;
    const context = canvas.getContext("2d");
    context.drawImage(element, 0, 0);
    return context.getImageData(50, 40, 1, 1).data[3];
  });
  expect(backgroundAlpha).toBe(0);

  await page.waitForTimeout(500);
  expect(await art.evaluate((element) => getComputedStyle(element).rotate)).not.toBe(styles.rotate);
});

test("keeps solutions visible when the API fails", async ({ page }) => {
  await page.route("**/api/solutions", route => route.fulfill({ status: 503 }));
  const failed = page.waitForResponse(response => response.url().endsWith("/api/solutions") && response.status() === 503);
  await openHome(page);
  await failed;
  await expect(page.locator(".solution-entry")).toHaveCount(4);
  await expect(page.locator("#solutions [role=alert]")).toHaveCount(0);
});

test("loads solution preview images before hover and switches them without remounting", async ({ page }) => {
  await page.route("**/api/solutions", (route) => route.fulfill({
    contentType: "application/json",
    body: JSON.stringify([
      { id: "sol_001", name: "Analytics Chat Agent", description: "Analytics" },
      { id: "sol_002", name: "Social Media Automation", description: "Social" },
      { id: "sol_003", name: "Website Chat Agent", description: "Chat" },
      { id: "sol_004", name: "E-commerce Chat Agent", description: "Commerce" }
    ])
  }));
  await openHome(page);

  const image = page.locator(".solution-photo img");
  await expect(image).toHaveAttribute("src", /analytics\.webp$/);
  await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0)).toBe(true);
  const imageElement = await image.elementHandle();

  for (const [id, scene] of [
    ["sol_002", "social"],
    ["sol_003", "chat"],
    ["sol_004", "commerce"],
    ["sol_001", "analytics"]
  ]) {
    await page.locator(`#solution-${id}`).hover();
    await expect(image).toHaveAttribute("src", new RegExp(`${scene}\\.webp$`));
    await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0)).toBe(true);
    expect(await image.evaluate((element, original) => element === original, imageElement)).toBe(true);
  }
});

test("crossfades the industry robot video at each loop to avoid playback stalls", async ({ page }) => {
  await page.route("**/images/industry-robot.webm", (route) => route.abort());
  await openHome(page);

  const videos = page.locator("#industries video");
  await expect(videos).toHaveCount(2);
  for (const video of await videos.all()) {
    await expect(video).toHaveAttribute("preload", "auto");
    await expect(video).toHaveJSProperty("loop", false);
  }
  await expect.poll(
    () => videos.nth(0).evaluate((element) => element.currentSrc.endsWith(".mp4") && element.readyState >= 2),
    { timeout: 20000 }
  ).toBe(true);

  await page.locator("#industries").scrollIntoViewIfNeeded();
  await expect.poll(() => videos.nth(0).evaluate((element) => !element.paused && element.readyState >= 2)).toBe(true);

  for (const activeIndex of [1, 0]) {
    await expect.poll(
      () => page.locator("#industries video.is-active").getAttribute("data-index"),
      { timeout: 12000 }
    ).toBe(String(activeIndex));
    const active = videos.nth(activeIndex);
    const outgoing = videos.nth(1 - activeIndex);
    await expect.poll(() => active.evaluate((element) => !element.paused && element.readyState >= 2)).toBe(true);
    await expect.poll(() => outgoing.evaluate((element) => !element.paused)).toBe(true);
    await expect.poll(() => outgoing.evaluate((element) => element.paused), { timeout: 3000 }).toBe(true);
  }
});

async function hasWebGL2(page) {
  return page.evaluate(() => {
    const canvas = document.createElement("canvas");
    const supportsWebGL2 = Boolean(canvas.getContext("webgl2"));
    const hasDeviceBudget = (navigator.deviceMemory ?? 4) > 2
      && (navigator.hardwareConcurrency ?? 4) > 2;
    return supportsWebGL2 && hasDeviceBudget && !navigator.connection?.saveData;
  });
}

test("renders the 3D scene when WebGL and device capabilities allow it", async ({ page }) => {
  const runtimeErrors = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") runtimeErrors.push(message.text());
  });
  await openHome(page);

  if (await hasWebGL2(page)) {
    await expect(page.locator(".immersive-canvas canvas")).toHaveCount(1, { timeout: 15000 });
    await expect(page.locator(".home-page")).toHaveAttribute("data-immersive", "");
  } else {
    await expect(page.locator(".immersive-canvas canvas")).toHaveCount(0);
    await expect(page.locator(".home-background-depth")).toBeAttached();
  }
  expect(runtimeErrors).toEqual([]);
});

test("releases the scene and keeps the page usable after real WebGL context loss", async ({ page }) => {
  await openHome(page);
  test.skip(!(await hasWebGL2(page)), "WebGL2 is unavailable in this test environment.");
  const canvas = page.locator(".immersive-canvas canvas");
  await expect(canvas).toHaveCount(1, { timeout: 20000 });

  const contextLost = await canvas.evaluate((element) => {
    const gl = element.getContext("webgl2");
    const extension = gl?.getExtension("WEBGL_lose_context");
    if (!extension) return false;
    extension.loseContext();
    return true;
  });
  test.skip(!contextLost, "The browser does not expose WEBGL_lose_context.");

  await expect(canvas).toHaveCount(0, { timeout: 10000 });
  await expect(page.getByRole("heading", { name: homeHeading })).toBeVisible();
  await expect(page.locator(".home-background-depth")).toBeAttached();
});

test("keeps the decorative layer behind content and non-interactive", async ({ page }) => {
  await openHome(page);
  const layers = await page.evaluate(() => ({
    decorationZ: Number(getComputedStyle(document.querySelector(".advanced-animated-background")).zIndex),
    contentZ: Number(getComputedStyle(document.querySelector(".app-shell > main")).zIndex),
    pointerEvents: getComputedStyle(document.querySelector(".advanced-animated-background")).pointerEvents
  }));

  expect(layers.decorationZ).toBeLessThan(layers.contentZ);
  expect(layers.pointerEvents).toBe("none");
  await expect(page.getByRole("link", { name: "Get Started" })).toBeEnabled();
});

test("keeps mouse-controlled depth effects from blocking navigation", async ({ page }) => {
  await openHome(page);
  await page.mouse.move(120, 180);
  await page.mouse.move(900, 520);
  await page.getByRole("link", { name: "Get Started" }).click();
  await expect(page).toHaveURL(/#consultation$/);
  await expect(page.getByRole("heading", { name: /Ready to Install AI Systems/ })).toBeVisible();
});

test("keeps touch users able to reach interactive content on mobile", async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: "http://127.0.0.1:4173",
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true
  });
  try {
    const page = await context.newPage();
    await openHome(page);
    const card = page.locator(".benefit-card--sales");
    await card.scrollIntoViewIfNeeded();
    const bounds = await card.boundingBox();
    expect(bounds).not.toBeNull();
    await page.touchscreen.tap(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
    await expect(page.getByRole("heading", { name: "More Sales" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Get Started" })).toBeEnabled();
    expect(await card.locator(".sales-chart").evaluate((chart) => getComputedStyle(chart).animationName))
      .not.toBe("none");
  } finally {
    await context.close();
  }
});

test("stays within common viewport widths during resizing and rapid scrolling", async ({ page }) => {
  await openHome(page);
  if (await hasWebGL2(page)) {
    await expect(page.locator(".immersive-canvas canvas")).toHaveCount(1, { timeout: 20000 });
  }
  const canvasCount = await page.locator(".immersive-canvas canvas").count();

  for (const width of [320, 390, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.mouse.wheel(0, 1800);
    await page.mouse.wheel(0, -1600);
  }

  await expect(page.getByRole("heading", { name: homeHeading })).toBeAttached();
  await expect(page.locator(".immersive-canvas canvas")).toHaveCount(canvasCount);
});

test("keeps the home and request forms usable across navigation", async ({ page }) => {
  await openHome(page);
  await page.getByRole("link", { name: "Book Your Free Demo" }).first().click();
  await expect(page).toHaveURL(/\/request$/);
  await expect(page.getByRole("heading", { name: requestHeading })).toBeVisible();

  await page.getByLabel("Industry").selectOption({ label: "Healthcare" });
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Describe your business challenge").fill("Reduce repetitive customer support work.");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByLabel("Full name")).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeVisible();

  await page.getByRole("link", { name: "Back to Home" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { name: homeHeading })).toBeVisible();
});

test("disables the 3D scene and global motion for reduced-motion preferences", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openHome(page);

  await expect(page.locator(".immersive-canvas canvas")).toHaveCount(0);
  const motionStyles = await page.evaluate(() => ({
    bodyAnimation: getComputedStyle(document.body).animationName,
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    consultationAnimation: getComputedStyle(document.querySelector(".consultation-art")).animationName
  }));
  expect(motionStyles.bodyAnimation).toBe("none");
  expect(motionStyles.scrollBehavior).toBe("auto");
  expect(motionStyles.consultationAnimation).not.toContain("consultation-art-idle-3d");
  await page.goto("/request", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: requestHeading })).toBeVisible();
  await expect(page.locator(".immersive-canvas canvas")).toHaveCount(0);
});

test("uses a readable CSS fallback when WebGL2 is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "WebGL2RenderingContext", {
      configurable: true,
      value: undefined
    });
  });
  await openHome(page);

  await expect(page.locator(".immersive-canvas canvas")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: homeHeading })).toBeVisible();
  await expect(page.getByRole("link", { name: "Get Started" })).toBeEnabled();
});

test("skips the 3D scene on a low-memory device", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "deviceMemory", { configurable: true, value: 1 });
  });
  await openHome(page);

  await expect(page.locator(".immersive-canvas canvas")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: homeHeading })).toBeVisible();
});

test("skips the 3D scene on a low-CPU device", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "hardwareConcurrency", { configurable: true, value: 2 });
  });
  await openHome(page);

  await expect(page.locator(".immersive-canvas canvas")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: homeHeading })).toBeVisible();
});

test("skips the 3D scene when data saver is enabled", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      value: {
        saveData: true,
        addEventListener() {},
        removeEventListener() {}
      }
    });
  });
  await openHome(page);

  await expect(page.locator(".immersive-canvas canvas")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: homeHeading })).toBeVisible();
});


test("estimates weekly savings and closes with Escape", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openHome(page);
  await page.getByRole("button", { name: "Estimate time saved" }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.locator("output")).toContainText("5.0 hours");
  await dialog.getByRole("slider").last().press("End");
  await expect(dialog.locator("output")).toContainText("10.0 hours");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
