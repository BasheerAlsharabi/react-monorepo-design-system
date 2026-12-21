import {
  createRootRoute,
  createRoute,
  createRouter,
  useNavigate,
  type RouterHistory,
} from "@tanstack/react-router";
import { RootLayout } from "./components/RootLayout";
import { parseDocsSection, type DocsSectionId } from "./data/docs";
import { projectCategories, projectStatuses } from "./data/projects";
import { DocsView } from "./pages/DocsView";
import { NotFound } from "./pages/NotFound";
import { PlaygroundHub } from "./pages/PlaygroundHub";
import { ProjectDetail } from "./pages/ProjectDetail";
import { ProjectsPortal, type PortalSearch } from "./pages/ProjectsPortal";

const validCategories = new Set<string>(["all", ...projectCategories]);
const validStatuses = new Set<string>(["all", ...projectStatuses]);

const rootRoute = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});

function validatePortalSearch(search: Record<string, unknown>): Partial<PortalSearch> {
  return {
    q: typeof search.q === "string" && search.q.length > 0 ? search.q : undefined,
    category:
      typeof search.category === "string" && validCategories.has(search.category)
        ? search.category
        : undefined,
    status:
      typeof search.status === "string" && validStatuses.has(search.status)
        ? search.status
        : undefined,
  };
}

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  validateSearch: validatePortalSearch,
  component: function PortalRoute() {
    const rawSearch = indexRoute.useSearch();
    const navigate = useNavigate({ from: indexRoute.fullPath });
    const search: PortalSearch = {
      q: rawSearch.q ?? "",
      category: rawSearch.category ?? "all",
      status: rawSearch.status ?? "all",
    };

    return (
      <ProjectsPortal
        search={search}
        onSearchChange={(partial) => {
          void navigate({
            search: (prev) => ({ ...prev, ...partial }),
            replace: true,
          });
        }}
      />
    );
  },
});

const projectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects/$projectId",
  component: function ProjectDetailRoute() {
    const { projectId } = projectRoute.useParams();
    return <ProjectDetail projectId={projectId} />;
  },
});

const docsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/docs",
  validateSearch: (search: Record<string, unknown>): { section?: DocsSectionId } =>
    typeof search.section === "string" ? { section: parseDocsSection(search.section) } : {},
  component: function DocsRoute() {
    const { section = "getting-started" } = docsRoute.useSearch();
    const navigate = useNavigate({ from: docsRoute.fullPath });

    return (
      <DocsView
        section={section}
        onSectionChange={(next: DocsSectionId) => {
          void navigate({
            search: { section: next },
            replace: true,
          });
        }}
      />
    );
  },
});

const playgroundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/playground",
  component: PlaygroundHub,
});

const routeTree = rootRoute.addChildren([indexRoute, projectRoute, docsRoute, playgroundRoute]);

export function createAppRouter(history?: RouterHistory) {
  return createRouter({
    routeTree,
    history,
    defaultNotFoundComponent: NotFound,
  });
}

export type AppRouter = ReturnType<typeof createAppRouter>;

declare module "@tanstack/react-router" {
  interface Register {
    router: AppRouter;
  }
}
