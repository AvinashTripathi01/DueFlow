// Requires the dedicated development instance in Test mode and its email verification-code flow.
import { createClerkClient } from "@clerk/backend";
import { randomBytes } from "node:crypto";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { clerkSetup, setupClerkTestingToken } from "@clerk/testing/playwright";
const origin = new URL(process.env.DUEFLOW_URL || "http://127.0.0.1:3000");
if (!["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname))
  throw Error("Use a local server.");
if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_test_"))
  throw Error("A dedicated development instance in Test mode is required.");
await clerkSetup({ dotenv: false, publishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY, secretKey: process.env.CLERK_SECRET_KEY });
const browser = await chromium.launch();
let stage = "open signed-out private route";
const context = await browser.newContext();
await setupClerkTestingToken({context});
const page = await context.newPage();
page.setDefaultTimeout(18000);
const run = randomBytes(6).toString("hex");
const testEmail = (n) => "dueflow-" + run + n + "+clerk_test@example.com";
const password = randomBytes(24).toString("base64url");
const button = (name) => page.getByRole("button", { name, exact: true });
async function signUp(n) {
  stage = "open sign-up form " + n;
  await page.goto(new URL("/sign-up", origin).href);
  await page.getByLabel("Email address", { exact: true }).fill(testEmail(n));
  await page.locator('input[name="password"]').fill(password);
  stage = "submit sign-up " + n;
  await button("Continue").click();
  stage = "verify synthetic email " + n;
  const code = page
    .locator('input[autocomplete="one-time-code"],input[name="code"]')
    .first();
  await code.waitFor();
  await code.pressSequentially("424242",{delay:80});
  if(await button("Continue").isEnabled().catch(()=>false) && await code.isVisible()) await button("Continue").click({timeout:1200}).catch(()=>{});
  stage = "first-time onboarding " + n;
  await page
    .getByRole("heading", { name: "Set up your sample workspace" })
    .waitFor();
  await page.getByLabel("Role",{exact:true}).selectOption("Owner");
  await page
    .getByLabel("Use the synthetic purchase order and records.")
    .check();
  await button("Open sample workspace").click();
  await page.getByText("Authenticated sample · Synthetic data").waitFor();
}
async function signOut() {
  stage = "open account menu";
  await page.locator("button.cl-userButtonTrigger").click();
  stage = "sign out";
  await page.getByRole("button", { name: /Sign out/i }).click();
  await page.waitForURL((u) => u.pathname === "/");
}
try {
  await page.goto(new URL("/app", origin).href);
  await page.waitForURL((u) => u.pathname.startsWith("/sign-in"));
  console.log("PASS configured signed-out private route denied");
  await signUp("a");
  console.log(
    "PASS identity A real sign-up, verification and first-time onboarding",
  );
  stage="profile and sample company preferences";
  await page.getByText("Company profile",{exact:true}).click();
  await page.getByText("Owner",{exact:true}).waitFor();
  await page.locator("button.cl-userButtonTrigger").click();
  await page.getByRole("button",{name:/Manage account/i}).click();
  await page.getByText("Profile details",{exact:true}).first().waitFor();
  await page.keyboard.press("Escape");
  console.log("PASS Clerk account profile and session-only company preferences");
  await button("Restore final acceptance obligation").click();
  for (const n of ["7.1", "7.2", "7.3"])
    await page.getByLabel("Verified clause " + n).check();
  await button("Approve payment schedule").click();
  await page.getByText("₹4,00,000", { exact: true }).waitFor();
  stage = "public vs private isolation";
  const demo = await context.newPage();
  await demo.goto(new URL("/demo", origin).href);
  await demo
    .getByRole("button", { name: "Restore final acceptance obligation" })
    .waitFor();
  await demo.close();
  await signOut();
  await signUp("b");
  await button("Restore final acceptance obligation").waitFor();
  console.log(
    "PASS identity B independent first-time onboarding and fresh sample; public demo independent",
  );
  await signOut();
  stage = "returning sign-in";
  await page.goto(new URL("/sign-in", origin).href);
  await page.getByLabel("Email address", { exact: true }).fill(testEmail("a"));
  await button("Continue").click();
  const pwd = page.locator('input[name="password"]');
  await pwd.fill(password);
  await button("Continue").click();
  // Clerk may verify a new device before resuming the session.
  const optionalCode = page
    .locator('input[autocomplete="one-time-code"],input[name="code"]')
    .first();
  const authSample = page.getByText("Authenticated sample · Synthetic data");
  await optionalCode.or(authSample).first().waitFor({ timeout: 30000 });
  if (await optionalCode.isVisible()) await optionalCode.fill("424242");
  await authSample.waitFor();
  assert.equal(new URL(page.url()).pathname, "/app");
  await button("Restore final acceptance obligation").waitFor();
  console.log(
    "PASS returning sign-in skips onboarding, previous financial edits discarded",
  );
  stage="invalidate synthetic session";
  const backend=createClerkClient({secretKey:process.env.CLERK_SECRET_KEY});
  const {data:users}=await backend.users.getUserList({emailAddress:[testEmail("a")]});
  assert.equal(users.length,1);
  const {data:sessions}=await backend.sessions.getSessionList({userId:users[0].id,status:"active"});
  assert.equal(sessions.length,1);
  const statusUrl=new URL("/app/session-status",origin);
  assert.equal((await page.request.get(statusUrl.href)).status(),200);
  if(process.env.DUEFLOW_TEST_EXPIRY==="1"){
    const expiry=Date.now()+310000;
    await backend.sessions.updateSession(sessions[0].id,{expireAt:new Date(expiry)});
    console.log("Waiting for natural expiry of the generated test session.");
    await new Promise(resolve=>setTimeout(resolve,expiry-Date.now()+2500));
  }else await backend.sessions.revokeSession(sessions[0].id);
  const response=await page.request.get(statusUrl.href,{maxRedirects:0});
  assert.equal(response.status(),401);
  stage="private page denies expired or revoked session";
  const restricted=await page.request.get(new URL("/app/onboarding",origin).href,{maxRedirects:0});
  assert.ok([303,307,308].includes(restricted.status()));
  assert.match(restricted.headers().location,/sign-in/);
  if(process.env.DUEFLOW_TEST_EXPIRY==="1"){
    assert.notEqual((await backend.sessions.getSession(sessions[0].id)).status,"active");
    console.log("PASS natural session expiry and direct server-side denial");
  }
  await page.goto(new URL("/app/onboarding", origin).href,{waitUntil:"domcontentloaded"});
  await page.waitForURL((u) => u.pathname.startsWith("/sign-in"));
  console.log("PASS invalidated session denied private onboarding; logout and cross-identity switching exercised");
} catch(e) {
  console.error("Failure type:",e.name,"browser connected:",browser.isConnected(),"page closed:",page.isClosed());
  // Never include provider URLs, generated passwords, codes, cookies or field values in test output.
  console.error(
    "FAIL at",
    stage,
    "· current path",
    new URL(page.url()).pathname,
  );
  console.error(
    "Visible form controls:",
    await page.locator("input, h1, h2, button").evaluateAll((els) =>
      els
        .filter((e) => e.getBoundingClientRect().width)
        .map((e) =>
          e.tagName === "INPUT"
            ? e.getAttribute("name") || e.getAttribute("autocomplete")
            : e.textContent?.slice(0, 55),
        )
        .filter(Boolean)
        .slice(0, 16),
    ).catch(()=>["page unavailable"]),
  );
  process.exitCode = 1;
} finally {
  await browser.close();
}
