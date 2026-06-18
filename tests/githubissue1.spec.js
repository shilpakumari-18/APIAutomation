import { test, expect } from '@playwright/test';
import 'dotenv/config';
 
test('Create bug report issue UI to API', async ({ page,request }) => {

await page.goto("https://github.com/login");

await page.locator("#login_field").fill(process.env.GITHUB_USERNAME);
await page.locator("#password").fill(process.env.GITHUB_PASSWORD);
await page.locator("//input[@type='submit']").click();


await page.goto("https://github.com/shilpakumari-18/APIAutomation/issues");

await page.locator("//span[text()='New issue']").click();
await page.getByPlaceholder("Title").fill("[Bug02] UserName textfield Accepting invalid emails");
await page.getByPlaceholder("Type your description here…").pressSequentially("[Bug02] UserName textfield Accepting invalid emails");
await page.locator("//span[text()='Create']").click();


const issue_list=await request.get("https://api.github.com/repos/shilpakumari-18/APIAutomation/issues",

    {
        headers :
        {
          Authorization : `Bearer ${process.env.GITHUB_TOKEN}`,
          Accept: 'application/vnd.github+json'
}});

expect (issue_list.status()).toBe(200);

const issue_body = await issue_list.json();
console.log(`Total issue : ${issue_body.length}`);
console.log("Issue Title:", issue_body[0].title);
expect(issue_body[0].title).toContain("[Bug02] UserName textfield Accepting invalid emails");


});