---
title: Understanding  Relationships
weight: 4
type: docs
description: >
  Kanvas uses relationships to map how interconnected components interact.
categories: [designer]
tags: [designs, relationships, components]
aliases:
  - /meshmap/concepts/relationships
---

## What are Relationships?

Relationships define the nature of interaction between interconnected components in Kanvas. They represent various types of connections and dependencies between components no matter the genealogy of the relationship such as parent, siblings, binding.

## Types of Relationships

Relationships are categorized into different kinds, types, and subtypes, so that can be expressive of the specific manner in which one or more components relate to one another.

Here is a list of the different types of relationships that Kanvas supports:

### 1. Edge Relationships

Edge relationships indicate the possibility of traffic flow between two components. They enable communication and interaction between different Components within the system. There are 6 subtypes of the edge relationship.

**i. Edge-Network:**

The Edge-Network relationship type configures the networking between one or more components. This deals with IP addresses and DNS names and provides stable endpoints for communication. For instance, a “Service” provides a stable endpoint for accessing multiple replicas of a “Deployment”. Here's a visual representation of this kind of relationship.

  ![example of edge-network relationship](images/EdgeNetworkRelationship.svg)

**ii. Edge-Firewall**

This acts as intermediary for communications which include standard networking protocols like TCP and UDP. It can enforce network policies to control traffic between components, for example between two Pods.

   ![example of edge-firewall relationship](images/edge_firewall_relationship_pod_to_pod.svg)

**iii. Edge-Mount**

   This subtype addresses the storage and access possibility between involved components. For example, a “PersistentVolume” can be mounted to a “Pod” to provide persistent storage for the pod’s data.

   ![example of edge-mount relationship](images/EdgeMountRelationship.svg)

**iv. Edge-Permission**

   This defines the permissions for components if they can have a possible relationship with other components. It ensures that only authorized components can interact with each other. For example, a “Role” can define permissions for Components to access specific resources.

   ![example of edge-permission relationship](images/edge_permission_relationship_cluster_role_service_account.svg)



**v. Edge-Reference**

The **Edge-Reference** relationship type represents a **logical or declarative link** between two components, where one component **refers to another by name, identifier, type, or scope**. This relationship allows components to dynamically locate, associate with, or depend on other components without being tightly coupled to them. It forms the basis for indirect communication, configuration reuse, ownership tracking, and dependency resolution in distributed systems.

This type of relationship does **not directly provide communication, access, or permission**, but **enables such interactions by declaring intent or pointing to another component**.


**Example of an Edge-Reference Relationship**

* A component that refers to a configuration object (e.g., referencing a config file or environment settings).
* A workload component referencing a credentials object or identity provider.
* A service referencing a volume or storage claim.
* A managed resource referencing its controller or owner entity.

**Kubernetes-Based Example**

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: example-pod
spec:
  containers:
    - name: app
      image: nginx
      envFrom:
        - configMapRef:
            name: app-config  # <- Reference to configuration object
  volumes:
    - name: secret-volume
      secret:
        secretName: app-secret  # <- Reference to secret
```



   ![example of edge-reference relationship](images/reference-deployment-configmap.png)

**vi. Edge-Annotation**

The **Edge-Annotation** relationship type depicts a connection between components without conveying any specific semantic meaning. It exists to help you, the designer, communicate how components relate to one another; Meshery does not manage or evaluate it. For example, you can use it to show how a set of AWS components connect to one another in an architecture diagram.

   ![example of edge-annotation relationship](images/Edge_Annotation_Relationship.svg)

### 2. Hierarchical Relationships

Hierarchical relationships involve either an ancestral connection of the components (i.e. the creation/deletion of a component higher up affects the existence of the components below in the lineage) or a connection which involves the inheritance of features from one component to the other. There are 3 subtypes of the hierarchical relationship (TagSets, which Kanvas also lists under Hierarchical, are covered separately in section 3).

**i. Hierarchical-Inventory**

  In this relationship the parent component contains or scopes its child components, and the parent's identity is patched onto each child. This implies that the parent component must be present or established before the child component can be created. For instance, in Kubernetes, a 'Namespace' can serve as a parent to 'Pods' within that namespace. Therefore, the namespace must be created beforehand for pods to be deployed within it. Here's an example of a Hierarchical-Inventory relationship

   ![example of hierarchical-inventory relationship](images/Hierarchical_Parent_Relationship.svg)

**ii. Hierarchical-Wallet**

  In this relationship the configuration of the child component is patched into the parent component. For example, a WASMFilter (binary and configuration) can be patched into an Istio EnvoyFilter. This implies that the configuration settings of the child are combined or integrated with the configuration settings of the parent. Here's an example of a Hierarchical-Wallet relationship

   ![example of hierarchical-wallet relationship](images/Hierachical_Inventory_Relationships.svg)

**iii. Hierarchical-Alias**

  In this relationship the child component is a nested object inside the parent component, and the child's configuration is patched into the parent. For example, a 'Container' is nested inside a 'Pod'. Here's an example of a Hierarchical-Alias relationship

   ![example of hierarchical-alias relationship](images/Hierarchical_Alias_Relationship.svg)

### 3. TagSets Relationships

These represent relationships between components of same Labels or Annotations key/value pairs. Labels and Annotations are two different types of Tags. Labels are often used to identify components and are visible on the design canvas. Annotations are often used to provide additional information about components.

![example of Tag sets](images/tags.png)
