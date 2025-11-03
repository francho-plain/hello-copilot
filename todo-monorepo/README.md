# Todo Monorepo

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

NX monorepo containing three Todo List implementations using **React 19+**, **Vue 3**, and **Angular 20**.

## Structure

```
todo-monorepo/
├── apps/
│   ├── todo-react/      # React 19+ with Vite
│   ├── todo-vue/        # Vue 3 with Composition API and Vite
│   └── todo-angular/    # Angular 20 with standalone components
└── libs/
    └── shared/
        ├── types/       # Shared TypeScript types
        └── data-access/ # Shared state management
```

## Features

All three applications share the same core functionality:
- ✅ Add new todos
- ✅ Mark todos as complete/incomplete
- ✅ Delete individual todos
- ✅ Filter todos (All, Active, Completed)
- ✅ Clear all completed todos
- ✅ Display todo counts

## Quick Start

### Installation

```bash
pnpm install
```

### Build Shared Libraries

Before running any app, build the shared libraries:

```bash
npx nx run-many -t build --projects=@todo-monorepo/shared-types,@todo-monorepo/shared-data-access
```

### Run Applications

**React App (Port 4200)**
```bash
npx nx serve todo-react
```
Open http://localhost:4200

**Vue App (Port 4201)**
```bash
npx nx serve todo-vue --port 4201
```
Open http://localhost:4201

**Angular App (Port 4202)**
```bash
npx nx serve todo-angular --port 4202
```
Open http://localhost:4202

## Development Commands

**Build all projects**
```bash
npx nx run-many -t build
```

**Lint all projects**
```bash
npx nx run-many -t lint
```

**View dependency graph**
```bash
npx nx graph
```

## Technologies

- **Build System**: NX 22
- **Package Manager**: pnpm
- **React**: React 19 + Vite
- **Vue**: Vue 3 (Composition API) + Vite  
- **Angular**: Angular 20 (Standalone Components) + esbuild
- **TypeScript**: Shared types across all apps
- **State Management**: Custom TodoStore shared across frameworks

---

## Keep TypeScript project references up to date

Nx automatically updates TypeScript [project references](https://www.typescriptlang.org/docs/handbook/project-references.html) in `tsconfig.json` files to ensure they remain accurate based on your project dependencies (`import` or `require` statements). This sync is automatically done when running tasks such as `build` or `typecheck`, which require updated references to function correctly.

To manually trigger the process to sync the project graph dependencies information to the TypeScript project references, run the following command:

```sh
npx nx sync
```

You can enforce that the TypeScript project references are always in the correct state when running in CI by adding a step to your CI job configuration that runs the following command:

```sh
npx nx sync:check
```

[Learn more about nx sync](https://nx.dev/reference/nx-commands#sync)

## Set up CI!

### Step 1

To connect to Nx Cloud, run the following command:

```sh
npx nx connect
```

Connecting to Nx Cloud ensures a [fast and scalable CI](https://nx.dev/ci/intro/why-nx-cloud?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) pipeline. It includes features such as:

- [Remote caching](https://nx.dev/ci/features/remote-cache?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task distribution across multiple machines](https://nx.dev/ci/features/distribute-task-execution?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Automated e2e test splitting](https://nx.dev/ci/features/split-e2e-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task flakiness detection and rerunning](https://nx.dev/ci/features/flaky-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

### Step 2

Use the following command to configure a CI workflow for your workspace:

```sh
npx nx g ci-workflow
```

[Learn more about Nx on CI](https://nx.dev/ci/intro/ci-with-nx#ready-get-started-with-your-provider?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Install Nx Console

Nx Console is an editor extension that enriches your developer experience. It lets you run tasks, generate code, and improves code autocompletion in your IDE. It is available for VSCode and IntelliJ.

[Install Nx Console &raquo;](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Useful links

Learn more:

- [Learn more about this workspace setup](https://nx.dev/nx-api/js?utm_source=nx_project&amp;utm_medium=readme&amp;utm_campaign=nx_projects)
- [Learn about Nx on CI](https://nx.dev/ci/intro/ci-with-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Releasing Packages with Nx release](https://nx.dev/features/manage-releases?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [What are Nx plugins?](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

And join the Nx community:
- [Discord](https://go.nx.dev/community)
- [Follow us on X](https://twitter.com/nxdevtools) or [LinkedIn](https://www.linkedin.com/company/nrwl)
- [Our Youtube channel](https://www.youtube.com/@nxdevtools)
- [Our blog](https://nx.dev/blog?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
