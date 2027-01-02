# Academy Instructor Console Guide


> A comprehensive guide to using the Instructor Console. Learn how to track learner progress, analyze test performance, and manage your academy's content and metrics.



The [Academy Instructor Console](https://cloud.layer5.io/academy/instructors-console) serves as your command center for the Layer5 Academy, providing both a comprehensive overview of your content and detailed insights into learner engagement.

### Gaining Access

Opening the console requires the **View Academy Metrics** permission in the selected organization. Without it, the console shows a missing-permission message that names the permission. Academy Admin, Organization Admin, and Provider Admin hold the permission by default. Academy Learner holds content access only and cannot open the console. User, Team Admin, Workspace Admin, and Billing Manager cannot open it either, unless an operator has added the permission to the role. Provider Admin can view the combined all-organizations scope. In that scope the console skips the not-configured check and aggregates across organizations. Role assignments are seeded defaults and an operator can change them. See [Roles and Permissions](https://docs.layer5.io/cloud/reference/default-permissions/).

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Enterprise Feature</h4>
  The Instructor Console and custom academy features are available exclusively for organizations on an Enterprise plan. <a href="https://layer5.io/pricing">Learn more</a>
</div>


![Academy Admin Role](./images/academy-admin.svg)

### Using the Content Creation Tool

The Instructor Console includes a Content Creation Tool to help you develop new learning materials. It's a simple, guided process that generates the initial configuration for your content.

The same flow is documented step by step, with the invitation it creates, in [Using Academy Content Template Creator](https://docs.layer5.io/cloud/academy/creating-content/using-content-template-creator/). It collects more than a title: content type, description, difficulty, categories, tags, banner, one workspace, one existing team, access status, an optional access end date, and the badge. The record starts not ready, public, and beginner. The last step gives you the front matter and the content ID.

![Content Creation Tool](./images/create-content-model.gif)

1. **Basic Information**: First, you'll provide the essential details for your new content, such as its **Content Type** (Learning Path/Certification/Challenge), **Title**, and **Description**.

    | Feature | Learning Path | Challenge | Certification |
    | :--- | :--- | :--- | :--- |
    | Primary Goal | To teach and guide through a comprehensive curriculum. | To solve a specific, hands-on problem in a competitive scenario. | To validate and prove existing knowledge through formal examination. |
    | Main Content | Lessons, informational pages, labs, and progressive assessments. | A set of instructions for a practical task and a validation mechanism. | A series of exams, potentially with a brief study guide. |
    | Outcome | Acquired knowledge and skills. | A score and rank status. | An optional, paid official certificate and a verifiable badge.|

2. **Content Details**: Next, you'll refine additional properties for the content.

> Need help understanding these properties? [Learn more](https://docs.layer5.io/cloud/academy/creating-content/creating-your-learning-path/#3-structure-your-content).

3. **Copy Template**: Finally, the Creation Tool presents you with a **"Generated Front Matter & Setup Guide"**. You'll copy this YAML configuration and place it at the top of the corresponding `_index.md` file in your content repository.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Console Creation Tool vs. Full Guides</h4>
  Think of the console&rsquo;s creation tool as a &lsquo;quick start&rsquo; generator. It generates the necessary configuration boilerplate, but the detailed work of writing, structuring files, and publishing your content is done in your Git repository. For that, you&rsquo;ll need to follow our <a href="https://docs.layer5.io/cloud/academy/creating-content/">comprehensive guides</a>.
</div>


## Understanding the Dashboard

Below the creation tool is the main dashboard, which provides an overview of your academy's statistics through a series of widgets.

### Core Metrics

These charts display your most important, high-level statistics, giving you a snapshot of your academy's health:

<!-- Screenshot out of date: it shows the old three-card row (Total Learners / Active Learners /
     Total Test Taken). The shipped Overview has the five cards listed below. Recapture against the
     current console. Tracked in layer5io/docs#1184. -->
![Core Metrics Dashboard](./images/core-metrics.png)

*This screenshot predates the current layout and is pending recapture. The console now shows the five cards described below.*

- **Total Learners**: Distinct learners who have registered for any of the organization's content.
- **Active Learners**: Measures current engagement. This is the number of distinct learners who have worked with your content this calendar month, giving you an idea of your active student body.
- **Registrations**: Every registration in the organization, whatever the state of the content it points at. This is the same total the [Learner Registration](#learner-registration) chart breaks down, so the two always agree.
- **Completion Rate**: Registrations marked completed as a share of all registrations.
- **Quiz Pass Rate**: Passed quiz attempts divided by all attempts. Retakes by one learner each count. The card's subtitle carries the underlying counts (for example "762 of 1,036 attempts passed"), so the raw attempt total is still visible. A rate below 60% is highlighted.

A rate card with nothing to divide renders as `-`, not `0%`. "Nobody has attempted this quiz yet" and "everybody failed it" are different facts, and reporting the first as zero would send you looking for a problem that isn't there.

**Strategic Uses**
- Monitor Total Learners growth - steady increases indicate growing academy reach
- Analyze Quiz Pass Rate - a low rate suggests challenging material or unclear content, a very high rate may indicate assessments that are too easy. The attempt count in the card's subtitle distinguishes a low rate over many attempts (a real difficulty signal) from one over a handful (not yet meaningful).

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">What Defines an 'Active Learner'?</h4>
  <p>The <strong>Active Learners</strong> metric is a key indicator for engagement and billing. It counts <em>learners</em>, not registrations, and it is scoped to the current calendar month.</p>
<p>A learner counts as active this month if, against academy content that is still live, they either created or touched a registration during the month, or submitted a quiz attempt during the month. A learner who does both counts once. A learner who enrolled months ago and takes a quiz this month is active this month, even though their registration row has not changed.</p>
<p>Because it counts distinct people over a monthly window rather than counting registrations, it is not directly comparable to the registration totals beside it, and it resets each month rather than accumulating. A learner who finished a curriculum long ago still counts as active in any month they take a quiz.</p>

</div>


<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">'Registrations' vs. 'Registrations Here'</h4>
  The <strong>Curricula</strong> tab has its own registrations card, named <strong>Registrations Here</strong>, which deliberately counts something narrower: only registrations against the published curricula listed on that tab. It is normally a smaller number than the Overview&rsquo;s <strong>Registrations</strong> card, which counts every registration in the organization including those against draft or retired content. That gap is expected, not a discrepancy - the card carries a tooltip explaining the difference.
</div>


### Content Details

This widget provides a quick inventory of your academy's content:

- **Content Version**: Shows the version of the academy content your learners are using. 
- **Content Stats**: Shows a quick count of the different types of content you've published. Each category is interactive; clicking on one will take you to the Academy Catalog, pre-filtered to show all your content of that type.

![Content Details](./images/content-details.png)

**Strategic Uses**
- Monitor content version updates - when version numbers don't change, check if your GitHub releases and Layer5 Cloud deployments are complete
- Track content distribution - if one content type dominates, consider diversifying your academy offerings

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Content Versioning and Release Process</h4>
  <p>If you&rsquo;ve recently published new content but don&rsquo;t see the version number updated here, it is likely due to the platform&rsquo;s two-stage release process. Your updates become fully live only after both your content repository&rsquo;s GitHub Release is created and the subsequent Layer5 Cloud release is deployed.</p>
<p>For a complete walkthrough of this workflow, see the <a href="https://docs.layer5.io/cloud/academy/creating-content/creating-your-learning-path/#6-publishing-your-content">Publishing Your Content Guide</a>.</p>

</div>


### Learner Registration

This chart provides an immediate visual summary of your learner base. 

![Learner Registration](./images/learner-registration.png)

While the chart will only display statuses that currently have data, the system recognizes the following five definitions, each represented by a specific color:
  -   `Registered` (Blue): The learner has enrolled but has not yet started the content.
  -   `In Progress` (Amber): The learner has started the content but has not yet finished it.
  -   `Completed` (Green): The learner has successfully finished all required parts of the content.
  -   `Failed` (Crimson): The learner did not pass the content.
  -   `Withdrawn` (Red): The learner has unenrolled from the content.

**Strategic Uses**
- Monitor the `registered` vs `completed` ratio - if `registered` grows much faster than `completed`, your content may be too difficult or lacks engagement
- Watch for large `withdrawn` segments - high withdrawal rates may indicate content quality issues or poor learner experience
- Track completion rates over time - improving rates suggest content optimization success, declining rates may signal new content challenges

### Content Metrics

It lists your content and ranks them by the total number of passes, giving you a clear view of what learners find most engaging. Each title is a direct link, allowing you to navigate straight to it.

![Content Metrics](./images/content-metrics.png)

**Strategic Uses**
- Identify top-performing content - high registration numbers indicate strong learner interest, use this to understand what resonates
- Monitor new content launch performance - if new Learning Paths get few registrations, check marketing or content positioning
- Compare content performance - if similar topics have very different registration numbers, investigate what makes the difference

### All Learners Report

The All Learners section provides a detailed, interactive table that allows you to track individual progress, see who is taking which content, and get a granular view of your learner base.

![All Learners Report](./images/learners.png)

#### Understanding the Table

Each row in the table represents a single user's registration for a specific content. Here's what each column means:

-   **USER**: The learner's information. Clicking the avatar will take you to their public user profile.
-   **CURRICULA**: The specific content the user is enrolled in. Clicking the title will navigate you directly to that content.
-   **REGISTERED AT**: A timestamp indicating when the user enrolled. This is shown as a relative time (e.g., "6 hours ago") and will display the full date on hover.
-   **STATUS**: The learner's current standing in the content. The definition for each status is provided in the Learner Registration section [above](#learner-registration).

#### Filtering and Finding Learners

To find specific groups of learners, use the filter control at the top-right of the table.

-   **Filter by Content Type**: Want to see everyone enrolled only in Certifications? Select `Certification` from the 'Content Type' filter.
-   **Filter by Status**: Need a list of everyone who has successfully finished content? Select `Completed` from the 'Status' filter.

#### Customizing Your View

You can customize which columns are visible to tailor the report to your specific needs. Click the **View Columns** button at the top-right of the table. A dropdown menu will appear, allowing you to check or uncheck columns to show or hide them.

![Filtering](./images/filter.png)

#### Navigating Through Pages

If there are a large number of learner registrations, the report is split into multiple pages. Use the controls at the bottom of the table to navigate through the data:

**Rows per page**: The table loads 20 registrations at a time by default. The Learners view does not export to a file.

**Strategic Uses**
- Identify at-risk learners - filter for users in `Registered` status for over 30 days, they may need support or content may be too challenging
- Gather feedback from recent completions - contact learners who moved to `Completed` status within the last week while content is fresh in their minds

### Analyzing Test Performance

The final section is dedicated to analyzing the performance of your assessments. 

![Test Statistics Overview](./images/test-stats.png)

#### Test Stats

These statistics provide a high-level summary of all test activities in your academy.

-   **Pass/Fail Summary Bar:** This bar chart gives you an at-a-glance comparison of the total number of passed attempts (green) versus failed attempts (red) across all tests.

The Overview also compares final exams with practice quizzes. Tests marked final gate completion of the content. Every other test is practice.

-   **Insight Cards:** These three cards automatically surface key trends and outliers from your data:
    -   **Lowest Pass Rate:** The quiz with the smallest share of passing attempts, helping you identify challenging content.
    -   **Highest Pass Rate:** The quiz with the largest share of passing attempts.
    -   **Most Attempted Test:** The quiz that learners have attempted the most times, regardless of the outcome.

    The two rate cards rank on pass rate rather than on raw pass and fail counts, and only tests with at least five attempts are ranked. Ranking on counts would measure popularity instead of difficulty - the test the most people take holds both the most passes and the most failures - and the attempts floor stops a single learner failing a brand-new quiz from crowning it the hardest test. In a young academy where no test has reached five attempts yet, the ranking falls back to the full set.

#### Test Metrics

The **Test Metrics** list provides a detailed performance breakdown for each individual test. Each test title in this list is a clickable link that will take you directly to that assessment.

The percentage (e.g., `33%`) shows the overall pass rate for that specific test.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Identifying Problem Areas</h4>
  Use this list to quickly identify which specific assessments are causing the most trouble for your learners. A low pass rate on a particular assessment might indicate that the source material needs clarification or that the questions themselves are unclear.
</div>


**Strategic Uses**
- Investigate difficult tests - when a quiz appears in the **Lowest Pass Rate** card, review the content and questions for clarity
- Monitor test attempt patterns - if **Most Attempted Test** has low pass rates, learners may be struggling with fundamental concepts
- Use pass rate trends - improving pass rates suggest content optimization success, declining rates may indicate new content is too challenging

## Frequently Asked Questions

<details>
<summary>I'm my organization's administrator. Can I assign Academy Admin roles?</summary>
Yes, you can assign Academy Admin roles to users within your organization. As an administrator, you have the ability to manage user permissions and roles in [user page](https://cloud.layer5.io/identity/users).
</details>

<details>
<summary>Can I export the All Learners Report to a CSV or Excel file?</summary>

Currently, the Instructor Console does not have a built-in feature to export the report directly to a file format like CSV. If you need this functionality urgently, please contact us at https://layer5.io/company/contact
</details>

<details>
<summary>Does "Quiz Pass Rate" count unique learners?</summary>

No. It is computed over attempts, not people: retakes by the same learner each count, so a learner who fails twice and then passes contributes two failures and one pass. It measures assessment outcomes, not how many distinct learners have been tested. For a headcount, use Total Learners or Active Learners.
</details>

## When the organization is not configured

The console reports data only for an organization that has an Academy content module and version configured. Until the first content version is published, the console shows a "not configured" state that lists what you get after configuration: learner registration and progress tracking, content creation tools, test analytics, and reporting. The provider all-organizations scope skips that check.

## Actions

| Action | Where | Effect |
| --- | --- | --- |
| Register new content | Content creation flow | Creates the content record, its invitation (except for provider-owned content), and the front matter for your repository. |
| Update content access | Curricula | Changes the team that can access the content, the access end date, the access status, the workspace, and the awarded badge. |
| Copy invite link | Curricula | Copies the link that registers a learner for the content. |
| Delete content | Curricula | Removes the content record after confirmation. |
| Withdraw a registration | Learners | Sets the registration to Withdrawn. Learners can also withdraw themselves. Withdrawing another learner requires View Academy Metrics. |

Curricula lists published content only. Draft and retired content is excluded, so its registrations count is normally smaller than the Overview total. Content that nobody has registered for is marked **Awaiting First Learner**. The two pass-rate rankings (lowest and highest) consider only tests with at least five attempts. While no test has five attempts, the ranking uses all tests.

