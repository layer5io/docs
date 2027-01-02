# Getting Started with Designs

> Learn how to create, import, and share cloud native infrastructure designs in Kanvas — from your first design to deployable architecture.


<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Follow Along with Jordan and Five</h4>
  Throughout the Kanvas docs, you&rsquo;ll follow <strong>Jordan Reyes</strong> — a developer and designer at Orbital Labs — as she creates, shares, and iterates on infrastructure designs. <strong>Five</strong> reviews her work and occasionally discovers that a design works better in practice than it does in theory. Their starting point is the <code>microservices-baseline</code> design in the <code>orbital-dev</code> workspace. <a href="/pr-preview/pr-1488/cloud/getting-started/meet-five/">Meet the full cast →</a>
</div>


## Sign in

Anonymous users can author designs and save them into a guest account. Sharing or publishing opens a sign-in prompt. On kanvas.new, Validate, Dry run, Deploy, Undeploy, connecting a cluster, and Operator mode open a prompt that directs you to the Meshery Playground or a self-hosted Meshery, including when you are signed in.

<figure>
  <img src="images/auth-login.png" alt="Layer5 Cloud login with GitHub, Google, and email options" />
  <figcaption>Sign-in page: continue with GitHub or Google, or log in with email.</figcaption>
</figure>

## Start here

1. [Starting from scratch](/pr-preview/pr-1488/kanvas/getting-started/starting-scratch/) — open Designer and create your first design.
2. [Importing a Design](/pr-preview/pr-1488/kanvas/getting-started/import-designs/) — bring in Kubernetes, Helm, Compose, or existing Meshery designs.
3. [Working with Components](/pr-preview/pr-1488/kanvas/getting-started/working-with-components/) — configure, copy, and arrange components on the canvas.
4. [Creating Relationships](/pr-preview/pr-1488/kanvas/getting-started/creating-relationships/) — connect components with context-aware edges.

Choose **Designer** when you are authoring infrastructure; switch to **Operator** when you are inspecting live clusters. See the [Kanvas overview](/pr-preview/pr-1488/kanvas/) for the mode chooser.

## Use Kanvas for your diagrams

<div class="td-card-group card-group p-0 mb-4">
<div class="td-card card border me-4">
<div class="card-header">
      Dev Env Documentation
    </div>
<div class="card-body">
    <p class="card-text">
        <p>The dev environment is an often overlooked but critical part of an organization&rsquo;s infrastructure. Knowing what clusters and services are used, how to run and test services locally, and how to troubleshoot are critical parts for getting a team up and running quickly. With Kanvas, you can easily embed designs into your How To and Getting Started guides, making it easy to create, maintain and update concise documentation.</p>
</p>
      </div>
  </div>

<div class="td-card card border me-4">
<div class="card-header">
      Migrations and Rollbacks
    </div>
<div class="card-body">
    <p class="card-text">
        <p>Migrations and rollbacks are some of the most important things to get right when they&rsquo;re needed. By making it easy to create, find, and reference these documents and diagrams, you can be confident that your processes will be understood and your knowledge up to date.</p>
</p>
      </div>
  </div>

<div class="td-card card border me-4">
<div class="card-header">
      Deployment Pipeline
    </div>
<div class="card-body">
    <p class="card-text">
        <p>Kanvas keyboard shortcuts and preset icons make it easy to create beautiful, informative designs that explain every aspect of your deploy, test, and monitor pipeline. Embed several designs in one document to cover all of your different services, vendors, and data stores.</p>
</p>
      </div>
  </div>

</div>


## From a saved design to a cluster

Validation checks every component against its schema and does not contact a cluster. A dry run sends the design to the target cluster without applying it. Deploy and undeploy apply to the Kubernetes contexts you select. If you select none, the action targets all connected clusters. Each resource Kanvas creates carries:

| Metadata | Key | Value |
| --- | --- | --- |
| Label | `design.meshery.io/id` | The design's ID |
| Annotation | `design.meshery.io/version` | The design version that was deployed |
| Annotation | `component.meshery.io/id` | The component the resource came from |

Validate Design permits both validation and dry runs. Deploy Design permits deploying. Undeploy Design permits undeploying. Those actions are disabled while the design is empty. Switching to Operator with unsaved changes asks "You have unsaved changes. Are you sure you want to leave?" A design's Operator view is named after the design, with `-View` appended, and filters on `design.meshery.io/id`.

The steps live on [Validating Designs](/pr-preview/pr-1488/kanvas/tasks/designs/validating-designs/), [Dry Running a Design](/pr-preview/pr-1488/kanvas/tasks/designs/dry-running-a-design/), [Deploying Designs](/pr-preview/pr-1488/kanvas/tasks/designs/deploying-designs/), and [Undeploying Designs](/pr-preview/pr-1488/kanvas/tasks/designs/undeploying-designs/).

