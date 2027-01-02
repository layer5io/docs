# Building Certifications


> A step-by-step guide to building a professional certification in the Academy.



In [Layer5 Academy](https://cloud.layer5.io/academy/), a **Certification** is a formal assessment designed to validate a learner's professional skills in a specific domain. Unlike a Learning Path, which guides a user through a curriculum, a Certification's primary goal is evaluation.

The successful completion of a Certification results in an official, shareable **Certificate of Completion** and a valuable badge, signifying a verified level of proficiency.

![example image](./images/index-page.png)

### When to Use a Certification

To understand its unique role, here is a comparison with other content types in the Academy. Use this table to decide if a Certification is the right format for your content.

| Feature | Learning Path | Challenge | Certification |
| :--- | :--- | :--- | :--- |
| Primary Goal | To teach and guide through a comprehensive curriculum. | To solve a specific, hands-on problem in a competitive scenario. | To validate and prove existing knowledge through formal examination. |
| Structure | Hierarchical (Path → Courses → Modules). | Typically a single, scenario-based task. | Flat; a collection of one or more exams. |
| Main Content | Lessons, informational pages, labs, and progressive assessments. | A set of instructions for a practical task and a validation mechanism. | A series of exams, potentially with a brief study guide. |
| Outcome | Acquired knowledge and skills. | A score, rank status. | An optional, paid official certificate and a verifiable badge.|

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Certification: Focus on Assessment, Not Instruction</h4>
  A Certification is ideal when the main objective is to test, not teach. It assumes learners have prior knowledge and are ready to prove their expertise. If the objective is instead for the learner to solve a concrete, hands-on problem, build a <a href="https://docs.layer5.io/cloud/academy/creating-content/building-challenges/">Challenge</a> rather than a Certification.
</div>


## How to Create Your Certification

Building a new certification involves setting up the correct directory structure and defining its properties through Markdown frontmatter.

### Find Your Organization ID and Certification ID {#find-your-organization-uuid-and-certification-id}

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #EBC017;" role="alert">
  <h4 class="alert-heading" style="color: #EBC017;">Important: Replace the Placeholder IDs</h4>
  Throughout this guide, you&rsquo;ll see references to <code>&lt;your-organization-uuid&gt;</code> and <code>&lt;your-certification-uuid&gt;</code> placeholders. Make sure to replace all of these with your actual IDs from the <a href="https://cloud.layer5.io/academy/instructors-console">Instructor Console</a> when you build your certification.
</div>


Each certification is tied to a specific organization and secured by a unique identifier. Layer5 Cloud generates these IDs for you, and they are what keep your content visible only under your own organization.

You'll need two IDs:
- **Certification ID**: A unique identifier for your specific certification that gets added to the front matter of your certification's index file
- **Organization ID**: Your organization's own ID, used in directory paths

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Generating Your IDs from the Instructor Console</h4>
  <p>The easiest way to get the correct IDs is by using the content creation tool.</p>
<ul>
<li>Navigate to the <a href="https://cloud.layer5.io/academy/instructors-console">Instructor Console</a> in Layer5 Cloud.</li>
<li>Use the &ldquo;Create New Content&rdquo; tool and fill in the information for your new content</li>
<li>The final step generates all the necessary materials to get started: the front matter, repository setup instructions, and your unique IDs.</li>
</ul>
<p><a href="https://cloud.layer5.io/academy/instructors-console">Learn more</a> about the Academy Console.</p>

</div>


### 1. Set Up the Directory Structure

All content for a new certification must reside within the `content/certifications/<your-organization-uuid>` directory. To keep content organized, each certification has its own folder named with a descriptive, URL-friendly slug.

The final URL will follow this pattern: `https://cloud.layer5.io/academy/content/certifications/<your-organization-uuid>/<certification-folder-name>/`

Below is the standard file structure:

```
content/certifications/<your-organization-uuid>
└── layer5-certification-exam/   <-- The <certification-name> directory
    ├── _index.md                      <-- Defines the certification's metadata
    ├── exam-1.md                      <-- (Optional) A standard content page for introduction
    ├── optional-exam-2.md             <-- An optional supplementary exam
    └── exam-3.md                      <-- A mandatory exam, accessible after completing all previous required units.
```

**Key Files:**
- **`_index.md`**: The entry point for your certification containing all metadata (title, description, banner, etc.)
- **Exam Files (`*.md`)**: Individual Markdown files containing the exams. Order and optional status are controlled by frontmatter, not filename.

### 2. Define the Certification with Frontmatter

The `_index.md` file's frontmatter controls how the certification is presented to users..

Here's a complete example of the YAML frontmatter for a certification's `_index.md` file:

```yaml
---
type: "certification"
id: "<your-certification-uuid>"
title: "Layer5 Network Certification"
description: "Validate your expertise in Layer5 networking technologies through comprehensive assessment"
banner: "images/layer5-icon.svg"
weight: 1
tags: [layer5, cloud, infrastructure]
level: "beginner"
categories: [platform]
badge: 
    png: "https://images.credly.com/images/f28f1d88-428a-47f6-95b5-7da1dd6c1000/twitter_thumb_201604_KCNA_badge.png"
    svg: "https://images.credly.com/images/f28f1d88-428a-47f6-95b5-7da1dd6c1000/twitter_thumb_201604_KCNA_badge.png"
    title: "Layer5 Certified"
    description: "Earn the Certification badge to showcase your expertise in Layer5 cloud services."
---
```

#### Frontmatter Fields Reference

> In this table, fields marked with ✅  are required, while those marked with – are optional.

| Field | Required | Description |
| :--- | :--- | :--- |
| `type` | ✅  | Must be set to `"certification"` to identify this content correctly. |
| `id` | ✅  | **Crucial.** A stable ID used to track learner progress. **Do not change.** |
| `title` | ✅  | The human-readable title that will be displayed to users. |
| `description` | ✅  | A comprehensive summary of the certification's scope and objectives. |
| `weight` | - | Controls the display order (lower numbers appear first). Items are sorted alphabetically by title if not specified.|
| `banner` | - | Path to a banner image located in the same folder (Page Bundle).  |
| `tags` | - | Keywords for content discovery. Multiple tags can be selected. |
| `level` | - | A string for the intended difficulty (`beginner`, `intermediate`, `advanced`). Default: `beginner`. |
| `categories` | - | A string that assigns the certification to a specific category. |
| `badge` | - | Defines the awarded digital badge. The png and svg fields accept either a full remote URL or a local file path for an image in the same folder (e.g., layer5-badge.svg).|

### 3. Add Content and Exams

A certification is primarily composed of exams. However, you can also include standard content pages to provide context.

  - **Exams:** The core assessable components. A certification can contain one or multiple exams.
  - **Informational Pages:** Standard Markdown pages that can serve as an introduction, a study guide, or a list of helpful resources.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">How to Create and Configure Exams</h4>
  <p>Every &ldquo;Exam&rdquo; file within a certification follows the unified Academy assessment standard.</p>
<p>For detailed instructions on how to write an exam file, define various question types, set scoring and passing percentages, and use advanced options, please refer to our comprehensive <a href="https://docs.layer5.io/cloud/academy/creating-content/integrating-assessments-in-the-academy/">Integrating Assessments in the Academy</a> guide.</p>

</div>


### 4. Managing Question Pools and Test Attempts

A **test** can include more questions than those presented to users in a single attempt, effectively turning it into a **test bank** — collection of all possible questions available for that test. When users retry the test, a new set of questions is drawn from the test bank for each attempt.

This behavior is controlled by the `numberOfQuestions` property in the front matter.

* If `numberOfQuestions` is **not defined**, all questions in the test are used in every attempt.
* If it **is defined**, the test is automatically divided into multiple sets, each containing the specified number of questions.

To ensure even division, the **total number of questions** must be a **multiple** of `numberOfQuestions`.

By default, the **number of retries** is set to the number of generated sets. However, you can increase it, in which case the question sets will **cycle** through repeatedly across attempts.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #EBC017;" role="alert">
  <h4 class="alert-heading" style="color: #EBC017;">Multi-Exam Certification Settings</h4>
  For certifications containing multiple exams, each exam may have its own test bank, question count, and retry settings.<br>
These configurations are defined per test and may differ across exams within the same certification.
</div>





## Learner Outcomes: Badges and Certificates

Successfully completing a certification provides learners with valuable, verifiable credentials.

### Badges

The badge is awarded when the learner passes the certification's final test, not when they finish every practice exam. A badge setting that points at a badge that no longer exists awards nothing, and the failure is logged. The badge is a verifiable credential learners can share on professional profiles.

See a live example on a [user's profile](https://cloud.layer5.io/user/a5eb9e0a-c9e3-4b66-890c-8f018e729306?tab=badges)

![example badge image](./images/badge.png)

### Official Certificates

When the certification defines a certificate, it is issued at the same moment the final test is passed. The registration status becomes Completed.

While the learning materials and exams are free, issuance of the official certificate is an optional paid feature. You do not handle payment. Each certificate gets its own ID, the recipient's first and last name, the organization, and the issue date. It is served at a public certificate page, and the learner receives an email. A failed email does not undo the certificate. Certificates do not carry an expiry date.


## Frequently Asked Questions

<details>
  <summary>Can my certification have only one exam?</summary>
  
Yes, it can. The simplest form of a certification consists of a single final exam. You can also include multiple independent exams if you wish to assess different skills.
</details>

<details>
  <summary>When should I choose to create a "Certification" instead of a "Learning Path"?</summary>
  
You should choose a Certification when your primary goal is to **test and assess** a learner's existing knowledge, rather than **teaching them** from scratch. A Learning Path focuses on instruction, while a Certification focuses on assessment.
</details>

<details>
  <summary>What does an "Optional" exam mean, and how does it affect a learner's progress?</summary>
  
An optional exam is supplementary material. Learners can take it, but they **do not** have to pass it to earn the final certificate. Its score **does not count** towards the certification's passing requirements. This is typically used for extra practice or to test non-core knowledge.
</details>

<details>
  <summary>How do I set an exam as "Optional"?</summary>
  
You need to add a specific field, `isOptional: true`, to the front matter of the exam's `.md` file. This field tells the system that the exam is not a mandatory requirement to pass the certification.
</details>

<details>
  <summary>Can I control the order of multiple exams within a certification?</summary>
  
Yes, you can. Each exam file's front matter has a `weight` field. Lower numbers result in an earlier display order. If you don't set a `weight`, the exams will be sorted alphabetically by file title by default.
</details>

<details>
  <summary>As a content creator, do I need to handle the certificate payment process?</summary>
  
No, you don't. The payment and certificate issuance process is handled by the Layer5 platform. You only need to focus on creating high-quality assessment content.
</details>

