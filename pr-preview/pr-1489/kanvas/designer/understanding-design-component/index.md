# Understanding Design Components


> A complete reference for all components available in the Kanvas designer.


When you're designing and visualizing in [Kanvas](https://kanvas.new/), you'll encounter a rich library of components. This guide will help you understand what these components mean and how they behave in your designs.

## Core Component Categories

[Components](https://docs.meshery.io/concepts/logical/components) in Kanvas fall into two fundamental categories, distinguished by whether they can be orchestrated (managed) during deployment.

### Semantic Components (Orchestratable)
These components represent actual infrastructure resources that Kanvas can understand and manage during deployment. They are "meaningful" because they map directly to real infrastructure elements. Examples include:
- Kubernetes resources (Pods, Services, Deployments)
- Cloud provider resources (AWS S3 buckets, Azure Functions)
- Infrastructure components (Load Balancers, Databases)

These components are orchestratable because Kanvas can create, configure, and manage their lifecycle during deployment.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Visual Distinction Rule</h4>
  <p>To help users quickly distinguish between component types, Kanvas follows a clear visual design rule:</p>
<ul>
<li>Semantic (Configurable) Components: Have a background to represent their status as &ldquo;real&rdquo; infrastructure resources</li>
<li>Non-semantic (Annotation) Components: Have transparent backgrounds, as they are purely visual aids</li>
</ul>
</div>


### Non-semantic Components (Annotation-Only)
These components are visual and organizational elements that help document and organize your designs. They are "meaningless" in terms of infrastructure because they don't represent deployable resources. Examples include:
- Text boxes and comments
- Shapes and containers for grouping
- Arrows and lines for relationships
- Labels and tags

Kanvas ignores these components during deployment as they are purely visual/organizational elements.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Visual Customization</h4>
  All components, whether semantic or non-semantic, support rich visual customization. For example, you can change a Kubernetes Pod&rsquo;s color from blue to green, modify its shape, or replace its background logo - it&rsquo;s all configurable!
</div>


## Semantic Components

These components represent real infrastructure that Kanvas can manage. They can be either built-in (like Kubernetes components) or custom components that you [create](https://docs.meshery.io/guides/configuration-management/creating-models).

![Example of using integrated components in Kanvas](images/component_style.gif)

Kanvas provides a rich ecosystem of semantic components through various integrations. While Kubernetes is a commonly used example, all integration models (like KEDA, Istio, AWS, etc.) provide components with the same orchestratable capabilities. To help you navigate this ecosystem, Kanvas organizes these components in a clear hierarchy:

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Integration Hierarchy</h4>
  <p>Kanvas organizes integrated components in a clear hierarchy:</p>
<ol>
<li><strong>Categories:</strong> High-level groups (e.g., &ldquo;Cloud Native Network&rdquo;, &ldquo;Database&rdquo;)</li>
<li><strong>Integration Models:</strong> Specific technologies (e.g., &ldquo;AWS App Mesh&rdquo;, &ldquo;Prometheus&rdquo;, &ldquo;Kubernetes&rdquo;)</li>
<li><strong>Semantic Components:</strong> Functional building blocks that can be deployed and managed</li>
</ol>
</div>


### Kubernetes Components Example

To illustrate how semantic components work in practice, let's examine Kubernetes components. As one of the most widely used integration models, Kubernetes components demonstrate how Kanvas implements its design principles while maintaining a distinct visual style:

![Example of using kubernetes components in Kanvas](images/k8s_style.gif)

For Kubernetes resources, Kanvas employs a thoughtful design system built on these key principles:

**Principle 1: Color and Structure**
- **Uniform Color Scheme:** Kubernetes component icons typically use a **distinctive blue background** as a standard identifier
- **Standardized Icon Structure:** The fundamental structure is consistent: an outer container shape with the blue background, encompassing a unique inner white symbol
- **Meaningful Inner Symbols:** The white symbol inside each icon is the crucial unique identifier for that specific Kubernetes Kind

**Principle 2: Shape as an Indicator**

The blue background is framed by different outer shapes that help identify the component's role:

- **Triangles:** Used for core networking resources like `Service` and `API Service`
- **Hexagons:** Used for foundational workload controllers like `StatefulSet`
- **Unique Polygons:** Used for specialized resources like `Endpoints`, `PriorityClass`, or `ValidatingWebhookConfiguration`

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Exploring All Integrations</h4>
  This guide covers the visual style of components. For a complete catalog of all technologies that Kanvas integrates, visit the <a href="https://docs.meshery.io/extensions/integrations">integrations directory</a>.
</div>


## Non-semantic Components

These components help you document and organize your designs without affecting the actual infrastructure. They include:

![Example of non-semantic components](images/shape_style.gif)

### Generic Shapes

The "Shapes" palette offers a diverse collection of annotation-only components for general-purpose diagramming. These are purely visual elements that won't be deployed.

![Generic shapes palette in Kanvas](images/shapes.png)

### Arrows

Arrows are annotation-only components for showing direction or creating simple visual annotations. They are static shapes intended for illustration.

![Static arrow shapes palette in Kanvas](images/arrows.png)

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Looking for Dynamic Connections?</h4>
  The arrows shown here are static visual aids. To represent actual, functional relationships between semantic components (like network traffic or dependencies), you should use the Edge system instead. <a href="https://docs.meshery.io/extensions/edges-shape-guide">Learn more</a>
</div>


### Flowchart Shapes

Kanvas includes a dedicated palette of standard flowchart shapes. These are annotation-only components that help document your design's logic and flow.

![Flowchart shapes palette in Kanvas](images/flowchart.png)

### Simple Line Icons

Kanvas provides a comprehensive library of **Simple Line Icons** as annotation-only components. These icons are intended for user-driven annotations and visual enhancement.

![Simple line icons palette in Kanvas](images/simple_line_icons.png)

## Component Visuals in Different Contexts

A single semantic component will be visually represented differently depending on where you encounter it in Kanvas. Let's take the Deployment component as an example:

1. **Deployment component with its distinctive shape and badge:**

<img src="./images/deployment-shape.png" alt="Deployment Component Shape" style="width:30%; height:auto;" />

2. **Deployment icon as it appears in a component selection panel:**

![Deployment icon in a component selection panel](images/deployment-icon.png)

3. **Deployment component as seen in a cluster resource overview:**

![Deployment component in a cluster resource overview](images/deployment-dashboard.png)

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Learn More About Interpreting Designs</h4>
  To learn how to interpret and understand designs in practice, including how components work together in a design, visit our comprehensive guide in the <a href="https://cloud.layer5.io/academy/learning-paths/mastering-meshery/introduction-to-meshery?chapter=interpreting-meshery-designs">Layer5 Academy</a>.
</div>


## Limits and deployed identity

Kanvas saves a new design only when it has at least one component, or a name that is not empty and not "Untitled Design". You cannot create a design while the organization scope is set to all organizations.

| Plan | Components per design |
| --- | --- |
| Personal | 100 |
| Team Designer | 200 |
| Team Operator | 100 |
| Enterprise | 300 |

When a design exceeds the limit, the save or import is rejected with HTTP 403. The server message is "Design exeeds maximum limit of N components supported by your current plan" (the misspelling ships). The canvas shows "Unable to save. Retrying...". If the organization is not entitled to add components, the save fails with HTTP 500 and "Org is not entitled to adding components to a design".

Image and text files dropped on the canvas are limited to 500 KB on every plan. The rejection says "Your current plan allows files up to 500 KB".

Every resource Kanvas deploys carries the label `design.meshery.io/id` and the annotations `design.meshery.io/version` and `component.meshery.io/id`. A new design starts public. Unpublishing sets visibility back to private. Other members need View Designs to read private designs that are not shared with them.

