# Creating Content for the Academy


> A hands-on tutorial that walks you through creating, structuring, and testing custom content (learning paths, certifications, and challenges) for the Layer5 Academy.



This guide provides a step-by-step walkthrough for creating and organizing new content in the [Layer5 Academy](https://cloud.layer5.io/academy). You'll learn how to set up your content repository, structure your content, add assets, preview your work, and publish it for your organization.

### Prerequisites

Before you dive into creating your first Academy content, it's helpful to be familiar with the core technologies and concepts used by the Academy platform. 

- **Git and GitHub**: All learning content is managed in a Git repository.
- **Markdown**: All content is written in standard Markdown. 
- **Hugo**: The entire Academy platform is built on the [Hugo](https://gohugo.io/) static site generator. 
- **Academy Template & Theme**: We provide an `academy-example` repository that serves as a pre-configured template. [Layer5 Academy theme](https://github.com/layer5io/academy-theme) to ensure your content is styled correctly right out of the box.
- **A Layer5 Cloud Account**: Required to obtain your Organization ID and Personal Access Token for publishing.

## 1. Set Up Your Content Repository

Start by preparing a dedicated Git repository for your learning content. Using our official Layer5 template to help you get started quickly.

### 1. Fork the academy-example Repository

- Go to the [academy-example repository](https://github.com/layer5io/academy-example) on GitHub.
- Click **Fork** to create a copy under your own GitHub account.

### 2. Clone Your Fork Locally

- Use the `git clone` command to download your forked repository. 
- Example:
  ```bash
  # Replace `<your-username>` with your actual GitHub username
  git clone https://github.com/<your-username>/academy-example.git
  cd academy-example
  git checkout -b <your-feature-branch>
  ```

### 3. Update the Go Module Path

1. Open the `go.mod` file located at the root of your `academy-example` project.
2. The first line will be: 
  ```go
  module github.com/layer5io/academy-example
  ```
3. Change this line to match your fork's path: 
  ```go
  module github.com/<your-username>/<your-repo-name>
  ```
4. Save the file, then commit and push this change to your repository.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Critical Step</h4>
  This step is essential. It updates your repository&rsquo;s &ldquo;identity card&rdquo; (<code>go.mod</code>) to match its new &ldquo;address&rdquo; (your GitHub URL). Without this change, the Academy publishing process will fail.
</div>


## 2. Understanding Content Types

The Academy supports three distinct content types, each designed for specific educational goals. Use this table to determine which format best suits your objectives.

| Feature | Learning Path | Challenge | Certification |
| :--- | :--- | :--- | :--- |
| Primary Goal | To teach and guide through a comprehensive curriculum. | To solve a specific, hands-on problem in a competitive scenario. | To validate and prove existing knowledge through formal examination. |
| Structure | Hierarchical (Learning Path → Courses → Modules). | Typically a single, scenario-based task. | Flat; a collection of one or more exams. |
| Main Content | Lessons, informational pages, labs, and progressive assessments. | A set of instructions for a practical task and a validation mechanism. | A series of exams, potentially with a brief study guide. |
| Outcome | Acquired knowledge and skills. | A score, rank status. | An optional, paid official certificate and a verifiable badge.|

## 3. Structure Your Content

The Academy uses a specific directory layout to keep each organization's content separate and secure. The structure varies depending on the content type you're creating.

### Find Your Organization UUID and Content ID

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #EBC017;" role="alert">
  <h4 class="alert-heading" style="color: #EBC017;">Important: Replace UUIDs</h4>
  Throughout this guide, you&rsquo;ll see references to <code>&lt;your-organization-uuid&gt;</code> and <code>&lt;your-content-uuid&gt;</code> placeholders. Make sure to replace all of these with your actual UUIDs from the <a href="https://cloud.layer5.io/academy/instructors-console">Instructor Console</a> when implementing your content.
</div>


Each piece of Academy content is tied to a specific organization and secured by a unique identifier (UUID). This is a system-generated ID that ensures your content is scoped only to your organization.

You'll need two types of UUIDs:
- **Content ID**: A unique identifier for your specific content (learning path, certification, or challenge) that gets added to the front matter of your content's index file
- **Organization ID**: Your organization's UUID that's used in directory paths

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Generating Your IDs from the Instructor Console</h4>
  <p>The easiest way to get the correct IDs is by using the content creation tool.</p>
<ul>
<li>Navigate to the <a href="https://cloud.layer5.io/academy/instructors-console">Instructor Console</a> in Layer5 Cloud.</li>
<li>Use the &ldquo;Create New Content&rdquo; tool and fill in the information for your new content</li>
<li>The final step generates all the necessary materials to get started: the front matter, repository setup instructions, and your unique IDs.</li>
</ul>
<p><a href="https://cloud.layer5.io/academy/instructors-console">Learn more</a> about academy console.</p>

</div>


### Create the Core Directories

Now, inside your academy repository, you should see the following top-level folders.

1. `content/<content-type>/<your-organization-uuid>/`
  This `content` directory is where all your written material lives. Replace `<content-type>` with either `learning-paths`, `certifications`, or `challenges`. The folder hierarchy you create here directly defines the navigation and organization of your content.
2. `layouts/shortcodes/<your-organization-uuid>/`
  This `layouts` directory is for advanced use. You can place custom **Hugo Shortcodes** here if you need special reusable components.

### Build the Content Hierarchy

The content structure varies by type:

#### Learning Path Structure
A **Learning Path** contains **Courses**. A **Course** is primarily broken down into **Modules**, but can also conclude with a final **Test** that serves as a course exam. Finally, a **Module** consists of individual **Pages** and **Labs**.

A high-level view of the learning path structure looks like this:

 ```text
 learning-paths/<your-organization-uuid>
 └── {learning-path-name}/ 
     ├── _index.md                            
     ├── course-1/
     │   └── _index.md                        
     └── course-2/  
         ├── _index.md   
         ├── course-exam.md  
         └── module-1/ 
             ├── _index.md                    
             ├── page-1/
             │   └── _index.md 
             ├── test.md 
 ```

#### Certification Structure
A **Certification** typically contains one or more **Exams** and optional study materials.

```text
certifications/<your-organization-uuid>
└── {certification-name}/
    ├── _index.md  
    ├── exam/
    │   ├── _index.md  
    ├── test-1/
    ├── test-2/
    └── test-3/
```

#### Challenge Structure
A **Challenge** is typically a single scenario-based task with lab and exam components.

```text
challenges/<your-organization-uuid>
└── {challenge-name}/
    ├── _index.md 
    ├── lab/
    │   ├── _index.md 
    ├── exam/
    │   ├── _index.md 
    └── content/
        ├── description/
        ├── getting-started/
        ├── faq/
        └── {other-sections}/
```

Each folder represents a level in the hierarchy. The `_index.md` file within a folder is crucial as it defines the metadata for that level, such as its `title`, `description`, and `type` (e.g., `type: "course"`, `type: "certification"`, or `type: "challenge"`). The final `.md` files represent your individual learning activities.

> For a deeper understanding of how Hugo uses `_index.md` to create content sections, you can refer to the official [Hugo Page Bundles documentation](https://gohugo.io/content-management/page-bundles/).

### Front Matter

Front matter is the configuration block at the top of every content file that defines its metadata. The most critical field is type, which tells the Academy how to render the content.

The front matter configuration varies depending on the content type. The following examples illustrate typical setups for each content type.

#### Frontmatter

All `_index.md` files use the same frontmatter structure. Only the `type` field differs based on the content level:

```yaml
---
type: "learning-path"  # or "certification", "challenge", "course"
title: "Cloud Fundamentals"
description: "A learning path focused on providing the technical knowledge required for advanced topics."
weight: 5
banner: "kubernetes-icon.svg"
id: "<your-content-uuid>"
tags: [kubernetes, infrastructure]
categories: [cloud]
level: "beginner"

# Table of content covered in the test
# Each domain can have a weightage (percentage) and subdomains (items)
# Weightage should sum up to 100 across all domains ( not strictly enforced, but recommended )
competencies:
  - title: "Domain 1"
    percentage: 10 # Weightage of this domain in the test
    items: 
       -  "Subdomain 1"
       -  "Subdomain 2"

  - title: "Domain 2"
    percentage: 30
    items:
      - "Subdomain 1"
      - "Subdomain 2"

  - title: "Domain 3"
    percentage: 60
    items:
      - "Subdomain 1"
      - "Subdomain 2"



# List of resource that are recommended to complete before taking the test
# Not strictly enforced, but recommended
prerequisiteKnowledge:
  - title: "Learning Path: Cloud Computing Basics"
    link: "https://academy-domain.com/learning-paths/cloud-computing-basics"
  - title: "Basic Certification: Networking Basics"
    link: "https://academy-domain.com/certifications/networking-basics"
  - title: "Basic knowledge of Linux command line"
    link: "https://linuxcommand.org/"

# List of additional resources for further reading 
relatedResources:
  - title: "Documentation"
    link: "https://docs.example.com/"
  - title: "Instructions"
    link: "https://instructions.example.com/"
  - title: "YouTube Channel"
    link: "https://www.youtube.com/c/example" 

# Additional attributes about the test
additionalAttributes: 
  - title: "Retake Policy"
    description: "One Retake allowed after 30 days"
  - title: "Labs"
    description: "Hands-on labs included"

---
```
 
 **Summary of Required Fields**

 > In this table, fields marked with ✅ are required, while those marked with – are optional.

| Applicable To                 | Field         | Required | Notes                                                                                                         |
| ----------------------------- | ------------- | :------: | ------------------------------------------------------------------------------------------------------------- |
| All                           | `title`       |    ✅     | The main display title.                                                                                       |
| All                           | `description` |    ✅     | A brief summary of the content.                                                                               |
| All                           | `weight`      |    -    | Controls the display order (lower numbers appear first). Items are sorted alphabetically by title if not specified.|
| All                           | `draft`       |    -    | If `true`, the page will not be published.                                                                    |
| **Learning Path**, **Certification**, **Challenge**, **Course** | `type`        |    ✅     | `learning-path`, `certification`, `challenge`, or `course` (singular). Plural values such as `learning-paths` are rejected. |
| **Learning Path**, **Certification**, **Challenge** | `id`          |    ✅     | **Crucial.** A stable UUID for tracking progress. **Do not change.**                                    |
| **Learning Path**, **Certification**, **Challenge** | `badge` | - | Defines the awarded digital badge. The png and svg fields accept either a full remote URL or a local file path for an image in the same folder (e.g., meshery-contributor-badge.svg).|
| **Learning Path**, **Certification**, **Challenge** | `level`       |    -    | A string for the intended difficulty (`beginner`, `intermediate`, `advanced`). Default: `beginner`. |
| **Learning Path**, **Certification**, **Challenge** | `banner`      |    -    | Path to a banner image located in the same folder (Page Bundle). |
| All | `tags`        |    -    | Keywords for content discovery. Multiple tags can be selected.                                                |
| All | `categories`  |    -    | The main categories for the content. Only one can be selected.                                                |


> For a complete list of all predefined variables and advanced usage, please refer to the official [Hugo Front Matter documentation](https://gohugo.io/content-management/front-matter/).

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Be Careful About the Content ID</h4>
  Renaming content after publication breaks nothing as long as the <code>id</code> is unchanged. Changing the <code>id</code> orphans every existing registration, because progress is recorded against that identifier. Two items that share an <code>id</code> are rejected at publish time.
</div>


## 4. Add Assets and Interactive Content

Enhance your course with images and other visual aids. The recommended and standard method for adding images is Page Bundling. This approach involves placing your image files directly alongside the Markdown content they belong to, which is simpler and keeps content organized.

<div class="alert alert-primary docs-alert docs-alert--primary" role="alert">
  <h4 class="alert-heading">Recommended Method: Page Bundling</h4>
  For all assets, please use the Page Bundling method. It simplifies asset management by co-locating images with the Markdown files that use them.
</div>


### Size Limits for Embedded Media

The Academy does not enforce a size limit. Large assets slow builds and can make them fail. Host large videos on an external platform and embed them with a `<video>` element that points at the hosted file. Every image needs descriptive alt text. The `usestatic` shortcode is deprecated.


### How to Add an Image

1.  Place your image file (e.g., `hugo-logo.png`) in the **same directory** as your Markdown file (e.g., `01-pods.md`). 

2.  In your `01-pods.md` file, embed the image using a **standard Markdown link**. The path should just be the filename.

    ```markdown
    ![The Hugo Logo](hugo-logo.png)
    ```

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #EBC017;" role="alert">
  <h4 class="alert-heading" style="color: #EBC017;">Legacy Method: Do Not Use</h4>
  The <code>usestatic</code> shortcode is <strong>deprecated</strong> and should not be used!
</div>


### How to Add a Video

**Page Bundling (Recommended)**
```markdown
<video controls width="100%">
  <source src="video-demo.mp4" type="video/mp4">
</video>
```

**External Hosting (Large Files)**
```markdown
{{< card title="Video Tutorial" >}}
<video controls preload="metadata">
  <source src="https://cdn.yourcompany.com/video.mp4" type="video/mp4">
  Your browser doesn't support HTML5 video.
</video>
{{< /card >}}
```

#### External Hosting Recommendations
For optimal performance, we recommend hosting large videos on dedicated platforms:
- **YouTube** (Free, public/private options)
- **AWS S3** (Requires bucket & CORS configuration)
- **Cloudflare Stream** (Paid, enterprise-grade)
- **Vimeo** (Paid, professional features)


#### Critical Considerations
- Best practice: Page Bundling

- Accessibility: Always include subtitle tracks (VTT format)

- Thumbnails: Set custom posters with ```poster="image.jpg"```

- Bandwidth: Self-hosted videos may incur significant costs

- Authentication: For private videos, use signed URLs (S3) or unlisted (YouTube)

## 5. Build and Preview Locally

Before publishing, it is crucial to preview your content locally to check for formatting errors, broken links, and overall structure.

```bash
# Set Up the Environment (One-time Task)
make setup
# Run the Local Preview Server
make site
```

This will start a local development server, where you can view your content as you build it.
![Preview site](./images/preview-site.png)

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Local Previews</h4>
  <p>The local preview uses a generic theme to show the structure and content. It <strong>will not</strong> display your organization&rsquo;s specific branding, such as custom logos or color schemes.</p>
<p>You can configure your organization&rsquo;s branding in the <a href="https://cloud.layer5.io/identity/organizations">Layer5 Cloud Organization Settings</a>.</p>

</div>


## 6. Publishing Your Content

Once you have tested your content locally, you can publish it to the [Layer5 Academy](https://cloud.layer5.io/academy) through our automated workflow.

To help you visualize how your content goes from a local file to live Academy content, the diagram below illustrates the entire end-to-end publishing workflow. It shows which components you will interact with directly and how the CI/CD pipeline handles the rest automatically.
























<style>
.meshery-embed-container {
  border: 1px solid #eee;
  border-radius: 4px;
  margin: 0rem auto;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.meshery-embed-container.full {
  width: 80%;
  height: 30rem;
}
.meshery-embed-container.half {
  width: 50%;
  height: 25rem;
}
.meshery-embed-container .cy-container {
  width: 100%;
  height: 100%;
}

@media (max-width: 850px) {
  .meshery-embed-container.full,
  .meshery-embed-container.half {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }
}
</style>


<div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
<div
    id="embedded-design-37c37d14-be76-487a-90aa-5ada0c1c115f"class="meshery-embed-container full"></div>

<a href="https://cloud.layer5.io/catalog/content/design/37c37d14-be76-487a-90aa-5ada0c1c115f" target="_blank" rel="noopener noreferrer">
  Open Design
</a>

</div>


<script src="..//creating-your-learning-path/images/embedded-design-academy-content-publishing-workflow.js" type="module"></script>


The process involves a one-time setup of secrets in your repository, followed by creating a GitHub Release to publish each new version of your content.

### Stage 1: Configure the Publishing Workflow (One-Time Setup)

To allow your repository to securely communicate with the Academy's build system, you must configure GitHub Secrets. This one-time setup ensures your publishing workflow can authenticate automatically.

#### 1. Verify Required Secret Names

First, confirm the **exact secret names** required by the workflow.

In your repository, open the workflow file at `.github/workflows/build-and-release.yml`. This confirms the workflow expects secrets named exactly `ACADEMY_ORG_ID` and `ACADEMY_TOKEN`.
  ```yaml
  with:
    orgId: ${{ secrets.ACADEMY_ORG_ID }}
    token: ${{ secrets.ACADEMY_TOKEN }}
    # ... and other parameters
  ```

#### 2. Set Up Repository Secrets

Now, create the two required secrets in your repository.

1.  Navigate to your GitHub repository and go to `Settings` > `Secrets and variables` > `Actions`.
2.  Ensure you are on the **Secrets** tab.
3.  Click `New repository secret` to add the following two secrets:
    1. **Name:** `ACADEMY_ORG_ID` 

       **Value:** Paste your unique Organization ID string.

    2. **Name:** `ACADEMY_TOKEN` 

       **Value:** Paste the personal access token generated from Layer5 Cloud by following the instructions below.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">How to Correctly Copy Your Token</h4>
  <p>When you generate a token from the <a href="https://cloud.layer5.io/security/tokens">Layer5 Cloud Tokens page</a>, you will get a JSON object like this:
<code>{&quot;meshery-provider&quot;:&quot;Meshery&quot;,&quot;token&quot;:&quot;eyj...your-long-token-string...&quot;}</code> You must copy only the token string itself—the value inside the quotes for the <code>&quot;token&quot;</code> key.</p>
<p>Do NOT include the curly braces <code>{}</code>, the <code>&quot;token&quot;:</code> key, or the surrounding quotes. The value you paste into the secret should begin with <code>eyj...</code>.</p>

</div>


Once configured correctly, your secrets page should look like this:
![Secrets page showing correct configuration](./images/setting.png)

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Alternative Method (Not Recommended)</h4>
  While you can hardcode your <code>ACADEMY_ORG_ID</code> directly in the workflow file, we strongly recommend using secrets for better security and flexibility.
</div>


### Stage 2: Publish by Creating a GitHub Release

With the setup complete, you can publish your content anytime by creating a new release.

1.  Ensure all your latest changes are committed and pushed to your repository's default branch.
2.  On your GitHub repository page, navigate to the **"Releases"** section.
3.  Click **"Draft a new release"**.
4.  Create a new version tag for your release (e.g., `v1.0.1`).
5.  Provide a title and description for your release.
6.  Click **"Publish release"**.

This action will automatically trigger the workflow, and your content will be deployed to the [Layer5 Academy](https://cloud.layer5.io/academy).

- The publish request is accepted only from an organization admin or owner. It calls Layer5 Cloud with your organization ID and the version.
- Your content will be available in the [staging environment](https://staging-cloud.layer5.io/) within approximately 10 minutes.
- Your content will go fully live to the production Academy platform during the next scheduled cloud release.
- If the build fails, your previous version stays live.

> **For Urgent Updates:** If you have a time-sensitive publishing request or encounter any issues with the automated process, please [contact the Layer5 team](https://layer5.io/company/contact) for expedited assistance.

![Release Example](./images/release-publish.gif)

## 7. Ongoing Maintenance and Updates

Once your content is live, you may need to perform routine tasks to keep your local environment and dependencies up-to-date.

### Updating the Academy Theme
The  [`academy-theme`](https://github.com/layer5io/academy-theme) provides the core layout, style, and features for your Academy content. Regularly updating it ensures you benefit from the latest improvements and bug fixes.

To upgrade to the latest theme version, run: 
```bash
make theme-update
```

You will see output similar to this as Hugo fetches the new modules:
```bash 
hugo mod get -u
hugo: collected modules in 1707 ms
go: downloading github.com/layer5io/academy-theme v0.1.6
go: upgraded github.com/layer5io/academy-theme v0.1.5 => v0.1.6
go: upgraded github.com/twbs/bootstrap v5.3.6+incompatible => v5.3.7+incompatible
```

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">When to Update?</h4>
  It&rsquo;s a good practice to update the theme before creating a new release or when you notice that your local preview is missing recent design changes.
</div>


### Clearing the Local Cache for Troubleshooting

If you encounter unexpected formatting issues or your content doesn't update correctly during local development, your build cache might be stale. Use the `make clean` command to resolve this.
This command first deletes the local build cache (`public` directory) and then restarts the development server, ensuring you are previewing a fresh build of your content.
```bash
make clean
```

## Frequently Asked Questions

<details>
  <summary>1. Why is my workflow failing with a <code>401 Unauthorized</code> or <code>User must be logged in</code> error?</summary>
  
This error indicates an issue with your <code>ACADEMY_TOKEN</code>. Please ensure you have correctly copied only the token string and not the entire JSON object from the downloaded file.
</details>

<details>
  <summary>2. Why is my workflow failing with a URL containing a double slash </code>( // )</code>?</summary>
  
A double slash in the URL (e.g., <code>.../api/academy//update/...</code>) means your <strong>ACADEMY_ORG_ID</strong> was not found. This typically happens when the secret name in your repository does not <strong>exactly match</strong> the name expected by the workflow file (e.g., <code>ORG_ID</code>).
</details>

<details>
  <summary>3. How do I handle updates or corrections after my content is live?</summary>
  
All content updates are managed through your Git repository. Simply commit and push your changes, then <strong>create a new GitHub Release</strong> with a new version number (e.g., <code>v1.0.2</code>). This automatically triggers the publishing workflow and updates your content on the Academy platform.
</details>

<details>
  <summary>4. What happens if my new content has an error?</summary>
  
The publishing process is designed to be safe. If your new content causes a build error, the workflow will fail, and the previously working version of the Academy will remain unchanged. Your broken update will not be published.
</details>

<details>
  <summary>5. How do I structure multiple courses under one learning path?</summary>

The structure is defined by your folder hierarchy. A learning path is a directory, and each course is a sub-directory within that path. This folder structure in your <code>content</code> directory directly maps to the content structure presented to users. For certifications and challenges, the structure is typically flatter with exams or scenario-based tasks.
</details>

<details>
  <summary>6. Why does my local build fail when adding large videos?</summary>
  
The Academy does not enforce a size limit. Large assets slow the build and can make it fail. Host large videos externally, as listed above.
</details>
 
<details>
  <summary>7. How to securely host private training videos?</summary>
  
Host the file outside the repository and point a <code>&lt;video&gt;</code> element at it. For private videos, use signed URLs or unlisted links. Add subtitle tracks (VTT) and a poster image. There is no <code>s3_signed_url</code> shortcode.
</details>

<details>
  <summary>8. How do I debug using Layer5 Cloud Events?</summary>

If your content is not appearing in the Academy after a GitHub release, it may have failed to publish. You can troubleshoot these issues using the **Events** section in [Layer5 Cloud](https://cloud.layer5.io).
 
To view publishing logs:
1. Navigate to **Settings > Events**
2. Switch to the **Audit** tab
3. Apply a filter using the action type:
 `AcademyUpserted`
This will show all attempts to upload content, including which ones failed and why.

**Common Errors You Might See**
- **Duplicate IDs**
  Two pieces of content using the same identifier. You can fix this by renaming or regenerating unique IDs.

- **Invalid Content Type**
  For example, ensure you use singular forms:
  - Use `type: "learning-path"` not `type: "learning-paths"`
  - Use `type: "certification"` not `type: "certifications"`
  - Use `type: "challenge"` not `type: "challenges"`

- **Missing Required Fields**
 Ensure that title, description, type, and id are included in the content's frontmatter.

 <div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Tip</h4>
  Use the event filter <code>AcademyRegisteredToContent</code> to track user activity, like who enrolled in which content.
</div>

</details>

