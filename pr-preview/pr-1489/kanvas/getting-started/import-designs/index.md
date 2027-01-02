# Importing a Design


> Learn how to import designs from various sources and formats, including Kubernetes manifests, Helm charts, Docker Compose files, and more.



[Kanvas](https://kanvas.new) acts as a powerful bridge, enabling you to import your existing application and infrastructure configurations from a wide variety of standard formats. It transforms these configurations into visual, editable, deployable, and shareable designs. This guide covers how to import designs, the supported formats, and important considerations.

## Accessing the Import Functionality

There are multiple ways to import a design.











<ul class="nav nav-tabs" id="tabs-0" role="tablist">
  <li class="nav-item">
      <button class="nav-link active"
          id="tabs-00-00-tab" data-bs-toggle="tab" data-bs-target="#tabs-00-00" role="tab"
          data-td-tp-persist="drag and drop" aria-controls="tabs-00-00" aria-selected="true">
        Drag and Drop
      </button>
    </li><li class="nav-item">
      <button class="nav-link"
          id="tabs-00-01-tab" data-bs-toggle="tab" data-bs-target="#tabs-00-01" role="tab"
          data-td-tp-persist="from kanvas toolbar" aria-controls="tabs-00-01" aria-selected="false">
        From Kanvas Toolbar
      </button>
    </li><li class="nav-item">
      <button class="nav-link"
          id="tabs-00-02-tab" data-bs-toggle="tab" data-bs-target="#tabs-00-02" role="tab"
          data-td-tp-persist="from layer5 cloud" aria-controls="tabs-00-02" aria-selected="false">
        From Layer5 Cloud
      </button>
    </li><li class="nav-item">
      <button class="nav-link"
          id="tabs-00-03-tab" data-bs-toggle="tab" data-bs-target="#tabs-00-03" role="tab"
          data-td-tp-persist="from github" aria-controls="tabs-00-03" aria-selected="false">
        From GitHub
      </button>
    </li>
</ul>

<div class="tab-content" id="tabs-0-content">
    <div class="tab-body tab-pane fade show active"
        id="tabs-00-00" role="tabpanel" aria-labelled-by="tabs-00-00-tab" tabindex="0">
        <p>You can drag a file from your local computer directly onto the Kanvas canvas to import a design.





<div class="md__image">
  <img src="images/importing-designs/drag-drop.gif" alt="Drag and Drop Import"
  class="md-image-responsive" />
  <button type="button" class="md__image-trigger" aria-label="Expand image: Drag and Drop Import"></button>
</div>
</p>

    </div>
    <div class="tab-body tab-pane fade"
        id="tabs-00-01" role="tabpanel" aria-labelled-by="tabs-00-01-tab" tabindex="0">
        <p>The most direct method is to click the <strong>hamburger menu</strong> (☰) in the top-left corner, then select the &ldquo;Import&rdquo; button in the Kanvas toolbar.





<div class="md__image">
  <img src="images/importing-designs/file-import.gif" alt="File Import Process"
  class="md-image-responsive" />
  <button type="button" class="md__image-trigger" aria-label="Expand image: File Import Process"></button>
</div>
</p>

    </div>
    <div class="tab-body tab-pane fade"
        id="tabs-00-02" role="tabpanel" aria-labelled-by="tabs-00-02-tab" tabindex="0">
        <p>Navigate to the <a href="https://cloud.layer5.io/catalog/content/my-designs">My Designs</a> page and click the &ldquo;Import&rdquo; button.





<div class="md__image">
  <img src="images/importing-designs/cloud-url.gif" alt="Cloud Import Process"
  class="md-image-responsive" />
  <button type="button" class="md__image-trigger" aria-label="Expand image: Cloud Import Process"></button>
</div>
</p>

    </div>
    <div class="tab-body tab-pane fade"
        id="tabs-00-03" role="tabpanel" aria-labelled-by="tabs-00-03-tab" tabindex="0">
        <p>Open the <strong>hamburger menu</strong> (☰) and select <strong>Import from GitHub&hellip;</strong>, or click the <strong>Import from GitHub</strong> tip on an empty canvas. You connect your GitHub account once, then pick repositories and files to turn into designs.





<div class="md__image">
    <picture>
      <source srcset="/pr-preview/pr-1489/contentimg/kanvas/getting-started/import-designs/images/importing-from-github/file-menu_hu_463180d1a7d6777f.webp" type="image/webp" width="1440" height="900">
      <img src="images/importing-from-github/file-menu.png" alt="File menu with the Import from GitHub entry under Import"
      width="1440" height="900"
      class="md-image-responsive" />
    </picture>
  <button type="button" class="md__image-trigger" aria-label="Expand image: File menu with the Import from GitHub entry under Import"></button>
</div>
</p>
<blockquote>
<p>See <a href="/pr-preview/pr-1489/kanvas/getting-started/import-designs/#import-from-github">Importing from GitHub</a> for each step.</p>
</blockquote>

    </div>
</div>


<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Recommendation: Use Kanvas Import</h4>
  For the most flexibility, we recommend initiating the import from within Kanvas. This interface gives you the option to either import the configuration as a brand-new design or merge it into a design you currently have open.
</div>


## Importing by Infrastructure Type

Kanvas supports a diverse set of infrastructure types and packaging formats. The following sections provide detailed requirements and instructions for each.

<div class="alert alert-custom docs-alert docs-alert--custom" style="border-color: #3772ff;" role="alert">
  <h4 class="alert-heading" style="color: #3772ff;">Cannot Import Folders Directly</h4>
  You can&rsquo;t directly import folders. If your infrastructure definition (like Kustomize or Helm) is in a folder, you must compress it into a single archive file before uploading.
</div>












<ul class="nav nav-tabs" id="tabs-3" role="tablist">
  <li class="nav-item">
      <button class="nav-link active"
          id="tabs-03-00-tab" data-bs-toggle="tab" data-bs-target="#tabs-03-00" role="tab"
          data-td-tp-persist="from kubernetes manifests" aria-controls="tabs-03-00" aria-selected="true">
        From Kubernetes Manifests
      </button>
    </li><li class="nav-item">
      <button class="nav-link"
          id="tabs-03-01-tab" data-bs-toggle="tab" data-bs-target="#tabs-03-01" role="tab"
          data-td-tp-persist="from a helm chart" aria-controls="tabs-03-01" aria-selected="false">
        From a Helm Chart
      </button>
    </li><li class="nav-item">
      <button class="nav-link"
          id="tabs-03-02-tab" data-bs-toggle="tab" data-bs-target="#tabs-03-02" role="tab"
          data-td-tp-persist="from docker compose" aria-controls="tabs-03-02" aria-selected="false">
        From Docker Compose
      </button>
    </li><li class="nav-item">
      <button class="nav-link"
          id="tabs-03-03-tab" data-bs-toggle="tab" data-bs-target="#tabs-03-03" role="tab"
          data-td-tp-persist="from a design" aria-controls="tabs-03-03" aria-selected="false">
        From a Design
      </button>
    </li>
</ul>

<div class="tab-content" id="tabs-3-content">
    <div class="tab-body tab-pane fade show active"
        id="tabs-03-00" role="tabpanel" aria-labelled-by="tabs-03-00-tab" tabindex="3">
        <p>Importing from a Kubernetes manifest is the most direct way to bring your existing configurations into Kanvas. This method is suitable for any standard <code>.yaml</code> or <code>.yml</code> file that conforms to the Kubernetes API specification, as well as for projects managed by Kustomize.</p>
<p><strong>1. Importing Plain Kubernetes Manifests:</strong> If you have Kubernetes configurations available as standard manifest files, you can import them directly.</p>
<ul>
<li><strong>Supported Packaging Formats:</strong> A standard <code>.yaml</code> or <code>.yml</code> file containing one or more Kubernetes resource definitions.</li>
</ul>
<p><strong>2. Importing a Kustomize Project:</strong> If you manage your Kubernetes configurations with Kustomize, a popular template-free tool for customization, you can import your entire project.</p>
<p>A key requirement when importing a Kustomize project is that you <strong>must provide the entire project directory</strong>, not just the <code>kustomization.yaml</code> file. This is because the <code>kustomization.yaml</code> file only contains instructions and references to other base manifest files. To correctly render the final configuration, Kanvas needs access to all of these related files.</p>
<ul>
<li><strong>Supported Packaging Formats:</strong> A archive (such as <code>.zip</code>, <code>.tar</code>, or <code>.tar.gz</code>) containing the complete Kustomize project directory. This archive must include the <code>kustomization.yaml</code> file and all of its referenced resources.</li>
</ul>

    </div>
    <div class="tab-body tab-pane fade"
        id="tabs-03-01" role="tabpanel" aria-labelled-by="tabs-03-01-tab" tabindex="3">
        <p>Helm is the standard package manager for Kubernetes. Importing a Helm chart into Kanvas allows you to visualize, manage, and customize complex applications. To ensure a successful import, you must provide the complete packaged chart. Importing individual chart files like <code>Chart.yaml</code> or <code>values.yaml</code> is not supported.</p>
<ul>
<li><strong>Supported Packaging Formats:</strong>
<ul>
<li><strong>Chart Archive (<code>.tgz</code>, <code>.tar</code>, or <code>.tar.gz</code>):</strong> The standard gzipped tarball format for distributing Helm charts.</li>
<li><strong>OCI image archive:</strong> A <code>.tar</code>, <code>.tgz</code>, <code>.tar.gz</code>, or <code>.zip</code> whose layers contain a Meshery design file. Only the first design in the archive is taken. An archive with no design file fails. An <code>oci://</code> reference, a Helm repository URL, a git clone URL, a directory, and pasted text are not import sources. An uncompressed <code>.tar</code> Helm chart is reported as needing gzip. Values overrides are not an import option. Individual chart files such as <code>Chart.yaml</code> cannot be imported.</li>
</ul>
</li>
</ul>

    </div>
    <div class="tab-body tab-pane fade"
        id="tabs-03-02" role="tabpanel" aria-labelled-by="tabs-03-02-tab" tabindex="3">
        <p>This import method provides a convenient bridge for developers looking to migrate their applications from a local Docker-based environment to Kubernetes. Kanvas will parse your <code>docker-compose.yaml</code> file and automatically translate your services into their equivalent Kubernetes resources.</p>
<ul>
<li><strong>Supported Packaging Formats:</strong> A standard <code>.yaml</code> or <code>.yml</code> file. Compose services are converted to Kubernetes resources, so the design contains Kubernetes components. A <code>version</code> key is not required.</li>
</ul>

    </div>
    <div class="tab-body tab-pane fade"
        id="tabs-03-03" role="tabpanel" aria-labelled-by="tabs-03-03-tab" tabindex="3">
        <p>This is Meshery&rsquo;s native format and provides a lossless way to save and import your designs. It preserves all of an application&rsquo;s component configurations as well as the visual layout, annotations, and metadata from the Kanvas designer.</p>
<ul>
<li><strong>Supported Packaging Formats:</strong>
<ul>
<li><strong>YAML File (<code>.yml</code>):</strong> The standard, human-readable file generated when you export a design.</li>
<li><strong>OCI Artifact:</strong> Designs can also be packaged as OCI artifacts, allowing them to be versioned and distributed via container registries.</li>
</ul>
</li>
</ul>

    </div>
</div>


## Importing from GitHub {#import-from-github}

**Import from GitHub** turns Kubernetes manifests, Helm charts, Docker Compose files, and Meshery designs in your GitHub repositories into designs, without downloading them first. Kanvas reads your repositories through Layer5 Cloud's GitHub App. Layer5 Cloud keeps the connection, so you connect once and every Kanvas session uses it. It is the same connection the [GitHub integration](/pr-preview/pr-1489/cloud/getting-started/github-integration/) in Layer5 Cloud creates.

You need:

- To be signed in to Layer5 Cloud. A Meshery Server that uses the local provider answers `GitHub import needs a remote provider, and this Meshery Server is using the local provider.`
- A GitHub account that can install the Layer5 GitHub App on the account or organization that owns the repositories.

Open it in Designer mode from the **hamburger menu** (☰) with **Import from GitHub...**, or from the **Import from GitHub** tip on an empty canvas. If neither appears, your Meshery Server's UI predates the feature. Upgrade Meshery, or import from the [Layer5 Cloud wizard](/pr-preview/pr-1489/cloud/getting-started/github-integration/) instead.

The **Import from GitHub** dialog has four steps:

| Step | What happens |
| --- | --- |
| Connect GitHub App | You install the Layer5 GitHub App on GitHub. Skipped when you are already connected. |
| Select Repositories | You choose the repositories to import from. |
| Import Designs | You pick files in each repository and import them. |
| Finish | Lists the designs this import created, each ready to open. |

Kanvas leaves out the optional snapshot steps of the Layer5 Cloud wizard. To add the [Kanvas Snapshot](/pr-preview/pr-1489/kanvas/concepts/kanvas-snapshot/) workflow to a repository, use the Layer5 Cloud wizard.

Clicking outside the dialog does not close it, so a click back onto Kanvas from the GitHub window keeps your picks. Close it with **Cancel** or the close button.

### Connect GitHub {#connect-github}

1. Click **Connect**. GitHub opens in a new window.
1. In that window, install the Layer5 GitHub App and choose which repositories it may reach.
1. Close the window when GitHub is done. While you are there, the dialog reads `Waiting for GitHub`. Kanvas checks for the new connection every few seconds and moves on to **Select Repositories** as soon as it appears.

![Connect GitHub App step showing GitHub as Not connected, with a Connect button](images/importing-from-github/connect.png)

If connecting does not finish, the step says why and offers the next step:

| Notice | What happened | What to do |
| --- | --- | --- |
| `Your browser blocked the GitHub window` | Your browser refused the new window. | Allow pop-ups for the site and click **Connect Again**, or click **Continue In This Tab**. See [Continue in this tab](#continue-in-this-tab). |
| `Could not open GitHub` | Kanvas could not open or use the GitHub window. | Click **Connect Again**, or **Continue In This Tab**. |
| `The GitHub window closed before you finished` | You closed the window before GitHub created the connection. Nothing was connected. | Click **Connect Again**, or **Continue In This Tab**. |
| `GitHub did not finish connecting` | Kanvas stopped waiting after 15 minutes. | If you finished on GitHub, click **Check Again**. Otherwise click **Connect Again**. |
| `GitHub is not connected yet` | You came back from GitHub in this tab and Layer5 Cloud has no connection for you. | If you finished in Layer5 Cloud, click **Check Again**. Otherwise click **Connect Again**. |
| `Could not check your GitHub connection` | Kanvas could not ask Layer5 Cloud whether you are connected. | Click **Check Again**. If your Layer5 Cloud session expired, sign in again first. |
| `GitHub cannot be connected right now` | Layer5 Cloud did not give Kanvas a usable address for installing its GitHub App. | Click **Connect Again**. If the notice returns, connect from the Layer5 Cloud wizard instead. |

#### Continue in this tab {#continue-in-this-tab}

When your browser blocks the GitHub window, you can connect without one.

![Notice that the browser blocked the GitHub window, with Connect Again and Continue In This Tab](images/importing-from-github/popup-blocked.png)

1. Click **Continue In This Tab**. The dialog reads `Taking you to GitHub`, and the tab goes to GitHub.
1. Install the Layer5 GitHub App on GitHub.
1. GitHub sends the tab back. Layer5 Cloud returns it to Kanvas when it recognizes your Meshery Server's address. **Import from GitHub** then reopens by itself, checks for the connection, and moves on to **Select Repositories**.

If the tab ends up in Layer5 Cloud instead, go back to Kanvas and open **Import from GitHub** again. Your connection is already there, so the dialog starts at **Select Repositories**.

The dialog reopens by itself only in the same browser tab and within an hour. A browser that blocks site data for Kanvas does not reopen it either. In those cases, open **Import from GitHub** yourself.

### Select repositories {#select-repositories}

The list shows only the repositories the Layer5 GitHub App can reach for your GitHub account, in pages of 15. Select one or more, then click **Next**. When the App reaches a single repository, it is selected for you.

A repository is missing when the App was not granted access to it. Grant the App access to it on GitHub, then re-authorize your connection in Layer5 Cloud. When the list is empty, the step offers **Check Again** and **Manage access in Layer5 Cloud**.

#### Re-authorize your GitHub connection {#re-authorize}

Layer5 Cloud lists your repositories only after GitHub confirms which installations and repositories your GitHub account can reach. When that confirmation is missing, for example for a connection made before Layer5 Cloud checked it, or when it no longer covers the App's installation, the step shows `Re-authorize your GitHub connection` instead of the list.

![Notice asking to re-authorize the GitHub connection, with Check Again and Re-authorize in Layer5 Cloud](images/importing-from-github/re-authorize.png)

1. Click **Re-authorize in Layer5 Cloud**. The Layer5 Cloud GitHub wizard opens in a new tab.
1. Click **Re-authorize** there and let GitHub confirm your access. Your repository settings are kept. See [Re-authorize an existing connection](/pr-preview/pr-1489/cloud/getting-started/github-integration/#re-authorize-an-existing-connection).
1. Come back to Kanvas and click **Check Again**.

### Pick files and import {#pick-files-and-import}

**Import Designs** shows one section for each repository you selected, with its file tree from the repository's default branch. Expand a section to work in it.

![Import Designs step with the acme/catalog repository expanded, showing 3 imported](images/importing-from-github/import-designs.png)

1. Select files. Selecting a folder selects every file the tree lists in it.
1. Click **Import**. Kanvas imports the selected files from every repository at once.
1. Check each file's result. An imported file shows a check mark. A file that failed shows an error with Layer5 Cloud's reason, and does not stop the other files. Each section's header counts the files imported and failed.
1. Pick more files and import again if you like, then click **Next**. **Next** is enabled once at least one file is imported or [skipped as imported before](#re-importing-from-github).

The tree lists `.yaml`, `.yml`, `.tar.gz`, `.tgz`, and `.tar` files, and hides folders that hold none of them. A folder's checkbox selects only the files listed, so a hidden file, such as a `.json` file, is not imported with its folder. Turn on **Show all file types** to list and select every file. Turning it off again clears the selection of any file it hides, so a hidden file is never imported.

**Back** returns to **Select Repositories** and keeps the files you loaded and selected.

Each file becomes a private design named after the file, which records the repository and path it came from. See [What an import produces](/pr-preview/pr-1489/cloud/getting-started/github-integration/#what-an-import-produces).

#### What a re-import skips {#re-importing-from-github}

Kanvas never changes a design you imported before. When a selected file has already been imported from the same repository and path, Layer5 Cloud skips it: the design is left as it is, including any edits you made to it since. The file shows `Already imported. Left unchanged.`, and the **Finish** step adds a line such as `2 files imported before were left unchanged.`

To bring a changed file into its design, use **Refresh from source** in Layer5 Cloud, which replaces the design's content with the file's current content. See [Refresh a design from its source](/pr-preview/pr-1489/cloud/getting-started/github-integration/#refresh-a-design-from-its-source). To update the existing designs or import a file again as a new design, use the Layer5 Cloud wizard, which asks what to do with files you imported before. See [Import from a repository again](/pr-preview/pr-1489/cloud/getting-started/github-integration/#import-from-a-repository-again).

### Finish {#finish}

**Finish** lists, for each repository, the designs this import created and the files that failed. Click **Open** beside a design to load it in Kanvas, which also closes the dialog. Click **Finish** to close the dialog and find the designs later among your designs. **Back** returns to **Import Designs**.

If your Layer5 Cloud session expires during any step, the step says `Your session with Layer5 Cloud has expired.` Sign in again, then retry.

## Frequently Asked Questions

<details>
  <summary>What happens if I drag and drop multiple files onto Kanvas at once?</summary>
  
Each supported file will be imported as a separate, new design. For example, if you drag three different Kubernetes manifest files onto Kanvas, three distinct designs will be created.
</details>

<details>
  <summary>What happens if I select multiple files in the File Upload dialog?</summary>
  
The "File Upload" dialog processes one file at a time. Dropping several files on the canvas imports each as a separate design.
</details>

<details>
  <summary>After importing a file, can I download my original, unaltered file?</summary>
  
A File Upload or URL Import does not keep the original file, so exporting later produces a new file from the current design. A GitHub import is different: each file becomes a private design named after the file. The design records the repository and file path it came from, and the imported file itself is stored with the design. GitHub imports read each file from the repository's default branch. The stored file is not offered for download, so exporting still produces a new file from the current design. Re-importing, refreshing, and viewing that source are covered in [Connect GitHub](/pr-preview/pr-1489/cloud/getting-started/github-integration/). Invalid files in a GitHub selection are reported per path and do not stop valid files from importing.
> For more details, see the [Exporting Designs](/pr-preview/pr-1489/kanvas/designer/export-designs/) guide.

</details>


<details>
  <summary>When I import from a Kubernetes manifest, Helm chart, or other type, and choose to merge this file into an existing design, can I download my original file?</summary>
  
When you choose to **merge** a new design into an existing one, Meshery first creates a separate design from your imported file before performing the merge. You can find this newly created design on your [My Designs](https://cloud.layer5.io/catalog/content/my-designs) page.
</details>

<details>
  <summary>Are there any differences, limitations, or special requirements for importing via File Upload, URL, or the GitHub Integration?</summary>
  
Yes. File Upload and URL Import are simple, one-time actions for importing a single design. In contrast, the **GitHub Integration** creates a deep, persistent connection to your GitHub account.

It requires you to install the Layer5 GitHub App, which then allows you to browse your repositories and select designs directly from [Kanvas](#import-from-github) or Layer5 Cloud. Importing a file you imported before leaves its design unchanged in Kanvas; see [What a re-import skips](#re-importing-from-github). Most importantly, this integration can enable a GitOps workflow by adding a GitHub Action to your repository that provides visual snapshots of design changes in your pull requests.
</details>

<details>
  <summary>Can I import a design from GitLab or Bitbucket?</summary>

Not as a repository connection. GitHub is the only source-code host Meshery integrates with directly: it is the only repository connection kind the platform defines, and the import form itself offers just two upload methods, **File Upload** and **URL Import**.

You can still bring in a design that lives in GitLab or Bitbucket, by either route:

- **URL Import** - give the import form a direct URL to the raw file. It must serve the file body itself, not a web page that renders it, and it must be reachable from the public internet.
- **File Upload** - download the file from your repository first, then upload it. This is the route to use for a self-hosted or otherwise private GitLab or Bitbucket server, which Meshery cannot reach.

What you do not get on either route is the persistent, repository-wide connection the GitHub integration provides - browsing repositories from the Meshery UI, and the GitOps workflow that posts visual snapshots of design changes onto pull requests.
</details>

<details>
  <summary>Is there a file size limit for imported designs?</summary>
  
The import dialog has no client-side size limit on a local file. A URL import is limited to a 16 MiB body, 5 redirects, 10 seconds to connect, and 30 seconds for the request. Only http and https are allowed, checked again on every redirect. Destinations that resolve to loopback, private, or link-local addresses are refused.

The components-per-design plan limit applies to URL imports and to every save: Personal 100, Team Designer 200, Team Operator 100, Enterprise 300. GitHub imports are not checked at import time. They are checked the first time the design is saved. Every failed import shows the same message, `Failed to import design "<name>"`. Nothing is saved when the server rejects the file. A failed merge shows `Failed to merge design: <reason>`.

Images and `.txt` files dropped on the canvas become canvas objects, not designs, and files over 500 KB are rejected whatever your plan. Archive types RAR and 7Z pass the drop check but fail at import. Other file types are ignored without a message.

The imported design is owned by you, placed in your selected workspace, public, at version 0.0.1, and records its detected source type. GitHub imports are the exception and are private. The import dialog takes a name of 1 to 255 characters, default "Untitled Design". Names are not required to be unique. If you leave the name empty, Kanvas uses the name inside the file, and drops use the file name. Import is hidden in Operator mode.
> Learn more about [plans](https://layer5.io/pricing).
</details>
