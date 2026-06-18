import { test, expect, request } from '@playwright/test';
import 'dotenv/config';



//https://github.com//
const BASEURL= "https://api.github.com";
const USER = "shilpakumari-18";
const REPO = "APIAutomation";

//https://api.github.com/shilpakumari-18/APIAutomation";


test('Create bug report issue API to UI', async ({ request, page }) => {

    console.log("token :", process.env.GITHUB_TOKEN ? "Loaded" : "Not Loaded");
    const newIssue = await request.post(

    `${BASEURL}/repos/${USER}/${REPO}/issues`,
    {
    headers: 
            {
                Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
                Accept: 'application/vnd.github+json'
            },

    data: 
        {
            title: '[Bug01] User unable to login',
            body: 'Login button is not working'
        }       
    }
);
     const response_body=await newIssue.json();
     console.log("STATUS:", newIssue.status());
     expect(newIssue.ok()).toBeTruthy();

     await page.goto("https://github.com/shilpakumari-18/APIAutomation/issues");

     const latest_issue = page.locator(`a:has-text("${response_body.title}")`).first();
     console.log(await latest_issue.innerText());});






