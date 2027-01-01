# Navigating Operator

> Operator mode is for operating your Kubernetes clusters and cloud native infrastructure. 



Discover and examine your Kubernetes clusters and cloud native infrastructure using Operator mode.

<figure>
  <img src="images/operator-no-context.png" alt="Operator empty state when no Kubernetes context is selected" />
  <figcaption>Operator with no Kubernetes context selected — choose one or more clusters to populate the topology (anonymous capture, Sep 2026).</figcaption>
</figure>

## Using Filters

Use filters to select the Kubernetes resources you want to view. Apply one or more filters — for example by namespace, kind, model, or label — to narrow the topology to the resources that matter. Combine filters to focus on a subset of your cluster without leaving Operator.

<figure>
  <img src="images/operator-filters.png" alt="Operator Filter Resources menu listing search, namespaces, kinds, models, and labels" />
  <figcaption>Filter Resources in Operator: search, namespaces, kinds, models, and labels. Captured without a cluster context selected (anonymous, Sep 2026).</figcaption>
</figure>

## Search and Select Specific Resources

The `search` filter keeps resource names that contain the text. Search narrows what is drawn and does not select anything. Selecting a resource opens the Details panel. A new, empty view shows Nodes and Namespaces across the clusters you select. A design's view is named `<design>-View` and filters on the `design.meshery.io/id` label. Every filter change refetches the snapshot and autosaves the open view. Operator draws a snapshot each time you load a view, change a filter, or change clusters.

## Connecting with Kubernetes Pods

Operator supports connecting to Kubernetes pods via the following methods.

- [Log Streaming](https://docs.layer5.io/kanvas/operator/log-streaming/): Learn how to live-tail logs from your Kubernetes pods and containers directly within the visual topology.
- [Interactive Terminal](https://docs.layer5.io/kanvas/operator/interactive-terminal/): Learn how to establish an interactive shell session with your containers.

## Working in Operator Mode

- [Views](https://docs.layer5.io/kanvas/operator/views/): Save, open, share and export named perspectives of your clusters.
- [Instance Details](https://docs.layer5.io/kanvas/operator/resource-details/): Inspect the live state, metrics and events of any discovered resource.
- [Performance Testing](https://docs.layer5.io/kanvas/operator/performance-testing/): Generate load against a Service or Ingress using a saved performance profile.

