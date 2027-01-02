---
title: Configuring Components
weight: 16
description: >
  Edit a component's configuration on the canvas, using the form Kanvas builds for it and its inline help.
categories: [designer]
tags: [designs]
aliases:
  - /kanvas/guides/designing/configuring-components/
---

A component is the fundamental building block of a design - it represents one piece of the infrastructure under management, and its configuration is what will actually be applied when the design is deployed. The component configurator is where that configuration is edited.

Kanvas does not ask you to write YAML for this. The form is built from the component's own definition, as published by the model it belongs to, so the fields you see are exactly the fields that component supports, in the version of the model you have selected.

## Opening the configurator

With a component on the canvas:

- **Double-click** the component, or
- **Right-click** it and choose **Configure**.

The configurator opens in a panel beside the canvas. The component stays selected while it is open, so you can see what you are editing.

## The header

| Control | What it does |
| --- | --- |
| Component icon | Hovering shows the model version the component is using. |
| Version menu | Appears when the model has more than one version available. Switching versions rebuilds the form against that version's definition. |
| Search | Filters the form down to matching fields. On a component with many fields this is far quicker than scrolling; if nothing matches, the form says so rather than appearing empty. |
| Help | Shows the component's own description, as published by its model. |
| Expand / collapse | Maximizes the configurator to fill the workspace, and restores it. |
| Delete | Removes the component from the design. |

## Tabs

The configurator is organized into tabs. Which are present depends on the component and on your permissions:

- **Config** - the component's specification. This is where the substantive configuration is done.
- **Labels** - Kubernetes labels and annotations for the component, edited separately from the rest of the spec so that metadata does not crowd out configuration.
- **Json Schema** - the raw schema the form was generated from, in a JSON viewer. Useful when you want to see exactly what a field expects, and it links out to the component's entry in the Meshery registry.
- **Relationships** - the relationships this component participates in, and the components at the other end of them.

## Field help and validation

Fields whose model definition includes a description carry their documentation with them. A **?** icon at the right of a field opens a tooltip containing that field's description, taken straight from the component's definition - so the guidance you get is the upstream project's own, not a Kanvas paraphrase. Nested objects and arrays carry the same help on their group headings.

If a field does not show a **?** icon (for example, OpenAPI meta-schema fields inside `CustomResourceDefinition` `openAPIV3Schema` or custom model definitions that omit a `description`), open the **Json Schema** tab to inspect its JSON type, format, and constraints and follow the link to the component's Meshery registry entry, or check the upstream project's API documentation.

When a value is not valid for that field, a red error icon appears alongside, and its tooltip gives the validation message. The component itself also picks up a validation warning badge on the canvas, so a problem you scroll past in the form is still visible when you close the panel. See [Interpreting Component Badges]({{< ref "kanvas/designer/interpreting-component-badges/index.md" >}}).

## Navigating Kubernetes component properties

Kubernetes components (such as `Deployment`, `Service`, `StatefulSet`, `DaemonSet`, `Job`, `CronJob`, and `Pod`) generate their **Config** forms and **?** tooltips directly from the Kubernetes OpenAPI v3 specification for the selected model version. That includes scalar fields such as `replicas`, `minReadySeconds`, and `progressDeadlineSeconds`, as well as nested objects such as `selector` and `strategy`.

Because workload components like `Deployment` and `Pod` expose over a thousand fields across nested `spec` and `template` sections, use these controls instead of scrolling through the full tree:

- Use **Search** in the configurator header to filter straight to a property name (for example `replicas`, `minReadySeconds`, `progressDeadlineSeconds`, `strategy`, or `ports`).
- Use the **Labels** tab for Kubernetes `labels` and `annotations` so metadata stays separate from `spec` settings.
- Use the **Json Schema** tab to check exact value types, formats, and enum constraints, and refer to the official [Kubernetes API Reference](https://kubernetes.io/docs/reference/kubernetes-api/) for full cluster behavior (including meta-schema fields like `CustomResourceDefinition` `openAPIV3Schema` rules that omit inline descriptions).

| Where in the configurator | Kubernetes properties found there |
| --- | --- |
| **Labels** tab | Component `labels` and `annotations` |
| **Config** tab | Resource `name`, `namespace`, and `spec` fields (for example `Deployment` `replicas`, `strategy`, `selector`, `minReadySeconds`, `progressDeadlineSeconds`, `revisionHistoryLimit`, `paused`, `template`; `Service` `type`, `ports`, `selector`, `clusterIP`) |
| **Json Schema** tab | Raw JSON schema types, formats, and Meshery registry link |
| **Relationships** tab | Canvas connections and bindings involving the component |

## Changes take effect as you type

There is no Apply button. Edits are written into the design shortly after you stop typing, the canvas updates to match, and the design is saved to your account - see [Saving Designs]({{< ref "kanvas/designer/saving-designs/index.md" >}}). Undo reverses a configuration change like any other edit.

***

### See Also

* **[Understanding Design Components]({{< ref "kanvas/designer/understanding-design-component/index.md" >}}):** What the components on the palette represent.
* **[Understanding Tool Modes]({{< ref "kanvas/designer/understanding-tool-modes/index.md" >}}):** Every mouse interaction available on the canvas, including the ones that open this panel.

## Palette search

Typing in the palette search box queries the Meshery registry after you pause for one second. Results appear in two groups, Models and Components. An empty result reads "Sorry, no matching records found". Search matches model and component names only. It does not match labels.
