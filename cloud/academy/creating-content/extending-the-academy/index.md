# Extending the Academy


> A high-level guide to understanding the architecture, features, and workflow for creating custom content on the Layer5 Academy platform.



The [Layer5 Cloud Academy](https://cloud.layer5.io/academy) is a modular learning management system (LMS) designed for building learning paths and interactive, hands-on challenges. It is deeply integrated into the Layer5 cloud ecosystem and **[Kanvas](https://kanvas.new/)** — a visual designer for cloud native infrastructure. This integration allows you to embed live visualizations, interactive designs, and contextual experiences directly into your courses.

This approach transforms learning from passive reading into active, hands-on practice.

![Example of Academy](./images/overview.png)

### Who Can Create Content

The ability to create, manage, and publish content is available to organizations on our **Enterprise Plan**. This plan includes full support for:

  - **Multi-tenancy:** Your content, users, and data are securely isolated from all other organizations.
  - **White-labeling:** You can brand the Academy with your own logo and color scheme.
  - **Customization:** You choose the learning paths, challenges, and certifications you publish. You cannot replace the theme's layouts, archetypes, or site-wide styles from a content repository. You can customize shortcodes only. Request theme changes through the theme's issue tracker.

> You can learn more about our subscription plans on the [Layer5 Pricing](https://layer5.io/pricing) page.

### Content Creation Process

We believe you should always own your content. That’s why the Academy is designed around a Git-native workflow that avoids vendor lock-in.

Instead of using a restrictive web UI, you manage all your learning content within **your own Git repositories**. This gives you the full power of version control, collaboration through pull requests, and a workflow that your developers are already comfortable with. 

The entire experience is powered by **[Hugo](https://gohugo.io/)**, a powerful static site engine, but we've abstracted away the complexity. You and your team only need to write in simple Markdown.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">No Web Development Skills Needed</h4>
  You don&rsquo;t need to be a web developer to create beautiful and effective learning content. The provided theme handles all the layouts, styling, and complex components, letting you focus solely on the quality of your material.
</div>


### Organizing Your Learning Paths

Your content is structured hierarchically to create a clear and logical learning experience for your users.

At the highest level, you have a **Learning Path**, which contains one or more **Courses**. Each Course is broken down into **Modules**, and each Module consists of individual learning activities like **Pages** (for text) and **Labs** (for hands-on practice). In addition, **Tests** can be integrated at various levels of this hierarchy. This modular structure makes your content easy to navigate, manage, and update.

For example, a **Learning Path** named **"Mastering Kubernetes"** might contain:
  * A **Course** on **"Core Concepts"**, which is broken down into multiple modules:
      * **Module 1: "Workload Fundamentals"**, containing a **Page** on the "Anatomy of a Pod" and a hands-on **Lab** for "Scaling Deployments".
      * **Module 2: "Networking Principles"**, containing a **Page** that covers "Services and Ingress" and a **Tests** on networking concepts.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #EBC017;" role="alert">
  <h4 class="alert-heading" style="color: #EBC017;">Content Isolation</h4>
  To ensure security and isolation, all of your content files must be placed within a directory named for your organization UUID. You&rsquo;ll learn the specifics of how to do this in our <a href="https://docs.layer5.io/cloud/academy/creating-content/creating-your-learning-path/">hands-on tutorial</a>.
</div>


### Advanced Content Features

Create custom Hugo shortcodes, mix HTML with Markdown, and add custom CSS styling to enhance your Academy content.

#### Content Format Support

The Academy platform supports **Markdown + HTML mixing** and **custom CSS styling**.

##### HTML + Markdown Integration

Combine Markdown syntax with HTML elements in the same file. Leave a blank line between a raw HTML block and the Markdown that follows it. Without the blank line, Hugo does not parse the next Markdown element and it renders as literal text. Markdown inside an HTML element is parsed only when blank lines separate it from the tags, so write short content inside HTML elements in HTML.

```markdown
## Markdown Heading

This is **bold** text in markdown.

<div style="background: #000000ff; padding: 20px;">
  <h3>HTML Section</h3>
  <p>This is HTML. Write the wording inside the tags as HTML.</p>
</div>

More **Markdown** follows the blank line after the div.
```

##### Custom CSS Support

The platform supports CSS through multiple methods:

1. **Inline CSS** (as shown above)
2. **CSS in shortcodes** (demonstrated below)
3. **CSS classes** in HTML elements

<style>
.custom-callout { 
  padding: 1rem; 
  margin: 1rem 0; 
  border-radius: 8px; 
  border-left: 20px solid #007bff;
  background: #39393a;
}
</style>
<div class="custom-callout">
  <strong>Live Example:</strong> 
This example demonstrates custom CSS styling within the Academy platform. The styling includes custom colors, padding, borders, and typography.

</div>

When properly rendered, you will see:
- Markdown after the HTML block, once a blank line separates them. Markdown jammed against a tag, or left inside a tag with no blank lines, stays literal text.
- Custom CSS styles applied (colors, spacing, borders)
- Seamless integration without layout conflicts
- Responsive behavior across different screen sizes

#### Creating Custom Shortcodes

Custom shortcodes are reusable components that enhance Academy content. They function as templates that accept parameters and generate HTML output.

##### Basic Shortcode

**Step 1:** Create the shortcode file in your organization's directory:

```shell
layouts/shortcodes/<your-organization-uuid>/custom-org-shortcode.html
```

**Step 2:** Define the shortcode template:

```html
{{ $names := .Get "names" }}
<div class="custom shortcode">
  {{ $names }}
 Hey! This is a custom shortcode
</div>
```

**Step 3:** Use the shortcode in your content:

```markdown

<div class="custom shortcode">
  Alex, Bob, Charely
 Hey! This is a custom shortcode
</div>
```

**How it works:**
- `{{ .Get "names" }}` retrieves the "names" parameter
- The shortcode outputs: "Alex, Bob, Charely Hey! This is a custom shortcode"
- You can reuse this shortcode throughout your Academy content

##### Shortcode with CSS

Add CSS styling to make shortcodes visually appealing.

**Example:** `layouts/shortcodes/<your-org-uuid>/styled-callout.html`
```html
<style>
.custom-callout { 
  padding: 1rem; 
  margin: 1rem 0; 
  border-radius: 4px; 
  border-left: 4px solid #007bff;
  background: #f8f9fa;
}
</style>
<div class="custom-callout">
  <strong>{{ .Get "title" | default "Note" }}:</strong> {{ .Inner }}
</div>
```

**Usage:**
```markdown
{{< styled-callout title="Custom CSS Example" >}}
This is a styled callout with custom CSS.
{{< /styled-callout >}}
```

**Result:**
<style>
.custom-callout { 
  padding: 1rem; 
  margin: 1rem 0; 
  border-radius: 8px; 
  border-left: 20px solid #007bff;
  background: #39393a;
}
</style>
<div class="custom-callout">
  <strong>Custom CSS Example:</strong> 
This is a styled callout with custom CSS.

</div>

**How CSS works in shortcodes:**
- `<style>` tags define the visual appearance
- `.custom-callout` creates a CSS class for styling
- The shortcode applies padding, margins, colors, and borders
- `{{ .Inner }}` displays the content between opening and closing shortcode tags

##### Advanced Hugo Features

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Email Customization</h4>
  The Layer5 Academy platform supports all Hugo shortcode features. For more advanced functionality, see the <a href="https://gohugo.io/content-management/shortcodes/">Hugo documentation</a>.
</div>


### Branded Email Communications

When a learner earns a badge or a certificate, Layer5 Cloud sends an email on behalf of your organization. Both messages take their logo, colors, and contact links from your organization settings. See [White-label Layer5 Cloud](https://docs.layer5.io/cloud/guides/self-hosted/white-labeling/). There is no separate template for challenge registration mail. Anonymous users never receive a badge email.

Below is an example email template showing how badge award notifications appear when white-labeling is enabled. The parts enclosed in `{{}}` are automatically replaced with your organization's specific information:

**Email Template Structure:**
```
From: no-reply@{{OrganizationDomain}}                    ← Your custom domain
Subject: New badge(s) awarded by {{OrganizationName}}    ← Your organization name

    Congratulations, {{Awardee}}!                        ← Student's name
    You have earned the following badges:

    {{Badges}}                                           ← Cicable badge with name and description

    [Go to Profile Button{{PublicProfileLink}}]          ← Direct link to profile

    Share your achievements with the world:
    X | LinkedIn | Facebook
---
{{OrganizationName}} Academy | Powered by Layer5 Cloud 
```

Here is a real-world example of the email:
![Example of Email](./images/example_email.png)

When users click the badge, they will go to the details in the Academy:
![Example of Badge](./images/example_badge.png)

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Email Customization</h4>
  The messages use your organization&rsquo;s logo, colors, and contact links from <a href="https://cloud.layer5.io/identity/organizations">Layer5 Cloud Organization Settings</a>. They are not a custom template you upload. If those settings cannot be read when the email is sent, the email still goes out with default branding. A failure to send the certificate email is logged and does not undo the completion or the certificate.
</div>


| | Badge email | Certificate email |
| --- | --- | --- |
| Sent when | A badge is awarded | The learner passes the final assessment of content that defines a certificate |
| Recipient | The learner | The learner, addressed by first and last name |
| Learner can turn it off | Yes, through the badge assignment and updates notification preference | No |
| Links | The learner's public profile | The certificate's public page |

The certificate link points to your organization's custom domain when one is set. Otherwise it points to the deployment's base address.

The Academy also renders a live Kanvas design inside a lesson with the `meshery-design-embed` shortcode. The publishing diagram on [Creating Content for the Academy](https://docs.layer5.io/cloud/academy/creating-content/creating-your-learning-path/) is a working embed. Choose shortcode names that do not match a shortcode the theme already provides.

