// Run against an already-running production build. All non-loopback requests are blocked.
import { chromium } from "playwright";
import assert from "node:assert/strict";

const origin = new URL(process.env.DUEFLOW_URL || "http://127.0.0.1:3000");
if (!["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname))
  throw Error("Use a local DueFlow server.");
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 960 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  const outside = [],
    errors = [];
  await context.route(/^https?:/, (route) => {
    if (new URL(route.request().url()).origin !== origin.origin) {
      outside.push(new URL(route.request().url()).hostname);
      return route.abort();
    }
    return route.continue();
  });
  page.on("pageerror", (e) => errors.push(e.message));
  const button = (name, scope = page) =>
    scope.getByRole("button", { name, exact: true });
  const label = (name, scope = page) => scope.getByLabel(name, { exact: true });
  const details = (name, scope = page) =>
    scope.locator("summary").filter({ hasText: name });
  const noOverflow = async () =>
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      "page has horizontal overflow",
    );
  const approve = async () => {
    await button("Restore final acceptance obligation").click();
    for (const n of ["7.1", "7.2", "7.3"])
      await label("Verified clause " + n).check();
    await button("Approve payment schedule").click();
  };
  const loadReceipt = async (text) => {
    await button("Records & import").click();
    if (text) await label("CSV contents").fill(text);
    else await button("Load sample receipt CSV").click();
    await button("Preview import").click();
  };
  const delivery = page.locator("#row-DEL");
  const openDelivery = async () => {
    if ((await delivery.getAttribute("open")) === null)
      await delivery.locator(":scope > summary").click();
  };
  await page.goto(origin.href);
  await page.getByRole("link", { name: "Request a health check" }).click();
  await label("I’m using synthetic details.").check();
  await button("Capture local request").click();
  await page
    .getByText("Request captured for Apex Precision Components")
    .waitFor();
  console.log("PASS local lead request");

  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await noOverflow();
    if(width===1440 && process.env.DUEFLOW_SCREENSHOTS)await page.screenshot({fullPage:true,path:"validation/landing.png"});
    await page
      .getByRole("link", { name: "Explore demo", exact: false })
      .click();
    await approve();
    await noOverflow();
    assert.match(await delivery.locator(":scope > summary").innerText(), /Amount matched/);
    assert.match(await delivery.locator(":scope > summary").innerText(), /Accounting date conflict/);
    if(process.env.DUEFLOW_SCREENSHOTS)await page.screenshot({fullPage:true,path:"validation/schedule-"+width+".png"});
    await openDelivery();
    await noOverflow();
    await page.getByText("₹4,00,000", { exact: true }).waitFor();
    assert.match(await delivery.innerText(), /Scheduled/);
    assert.match(await delivery.innerText(), /Accounting date conflict/);
    assert.match(await page.locator("#row-ADV").innerText(), /Received/);
    assert.match(
      await page.locator("#row-FIN").innerText(),
      /Planned coverage gap/,
    );
    if (width !== 1440) await page.goto(origin.href);
  }
  console.log(
    "PASS responsive landing and approved baseline at 360, 768 and 1440px",
  );
  await details("Correct accounting date", delivery).click();
  await label("Review note", delivery).fill("Reviewed clause 7.2 and QA-14.");
  await button("Confirm date correction", delivery).click();
  assert.doesNotMatch(await delivery.innerText(), /Accounting date conflict/);
  await label("Evaluation date").fill("2026-12-10");
  assert.match(await delivery.innerText(), /Due today/);
  await label("Evaluation date").fill("2026-12-11");
  await label("Follow-up draft", delivery).waitFor();
  await label("Open dispute · blocks follow-up", delivery).check();
  assert.equal(await label("Follow-up draft", delivery).count(), 0);
  await label("Open dispute · blocks follow-up", delivery).uncheck();
  await label("I reviewed this draft and its balance.", delivery).check();
  await button("Copy reviewed draft", delivery).click();
  await page.getByText("Reviewed draft copied. Nothing sent.").waitFor();
  await label("Evaluation date").fill("2026-12-12");
  assert.equal(await label("I reviewed this draft and its balance.",delivery).isChecked(),false);
  assert.equal(await button("Copy reviewed draft",delivery).isDisabled(),true);
  await label("Evaluation date").fill("2026-12-11");
  console.log("PASS date correction, eligibility, dispute, stale review invalidation, reviewed copy");

  await loadReceipt();
  const csv = await label("CSV contents").inputValue();
  await button("Confirm import").click();
  await page.getByText("₹2,00,000 unallocated", { exact: false }).waitFor();
  await label("Obligation").selectOption("DEL");
  await button("Confirm allocation").click();
  await button("Payment schedule").click();
  await openDelivery();
  await page.getByText("₹2,00,000", { exact: true }).first().waitFor();
  assert.match(
    await label("Follow-up draft", delivery).inputValue(),
    /1,50,000/,
  );
  await loadReceipt(csv);
  await page.getByText("Already present: RC-B").waitFor();
  assert.equal(await button("Confirm import").isDisabled(), true);
  await label("CSV contents").fill(csv.replace("RC-B", "RC-C") + "\nBROKEN");
  await button("Preview import").click();
  assert.equal(await button("Confirm import").isDisabled(), true);
  const issue=page.locator(".inset").filter({has:page.getByRole("heading",{name:"Import preview"})}).getByRole("alert");
  assert.equal(await issue.count(),1);
  assert.equal(await issue.innerText(),"Row 3: Expected six fields.");
  await loadReceipt(csv.replace("RC-B", "RC-C").replace("200000", "150000"));
  await button("Confirm import").click();
  await label("Obligation").selectOption("DEL");
  await button("Confirm allocation").click();
  await button("Payment schedule").click();
  await openDelivery();
  assert.match(await delivery.innerText(), /Received/);
  assert.equal(await label("Follow-up draft", delivery).count(), 0);
  console.log(
    "PASS unallocated, partial and full receipt, invalid and duplicate imports",
  );
  await page.getByText("Review history ·", { exact: false }).click();
  await page.getByText("1 Dec 2026 → 10 Dec 2026").waitFor();
  await details("Reset sample").click();
  await button("Confirm reset").click();
  await button("Restore final acceptance obligation").waitFor();
  assert.equal(await button("Approve payment schedule").isDisabled(), true);
  await page.keyboard.press("Tab");
  assert.ok(
    await page.evaluate(() => document.activeElement !== document.body),
  );
  const focus=await page.evaluate(()=>{const css=getComputedStyle(document.activeElement);return [css.outlineStyle,parseFloat(css.outlineWidth)]});
  assert.equal(focus[0],"solid");assert.ok(focus[1]>=2);
  assert.deepEqual(errors, []);
  assert.deepEqual(outside, []);
  console.log(
    "PASS source date history, reproducible reset, keyboard focus, zero external requests and zero page errors",
  );
} finally {
  await browser.close();
}
