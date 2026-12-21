import { SearchIcon } from "@rds/icons";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Input,
  Select,
  Text,
} from "@rds/ui";
import type { BadgeTone } from "@rds/ui";
import { Link } from "@tanstack/react-router";
import { projectCategories, projects, projectStatuses, type ProjectStatus } from "../data/projects";

export type PortalSearch = {
  q: string;
  category: string;
  status: string;
};

const statusToneMap: Record<ProjectStatus, BadgeTone> = {
  stable: "success",
  beta: "warning",
  planned: "neutral",
};

export type ProjectsPortalProps = {
  search: PortalSearch;
  onSearchChange: (next: Partial<PortalSearch>) => void;
};

export function ProjectsPortal({ search, onSearchChange }: ProjectsPortalProps) {
  const normalizedQuery = search.q.trim().toLowerCase();

  const filteredProjects = projects.filter((project) => {
    const matchesQuery =
      !normalizedQuery ||
      project.name.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery));

    const matchesCategory = search.category === "all" || project.category === search.category;
    const matchesStatus = search.status === "all" || project.status === search.status;

    return matchesQuery && matchesCategory && matchesStatus;
  });

  const resetFilters = () => {
    onSearchChange({ q: "", category: "all", status: "all" });
  };

  return (
    <section className="portal-page" aria-labelledby="portal-heading">
      <div className="portal-hero">
        <Text as="h1" id="portal-heading" size="3xl" weight="bold">
          React Monorepo Design System
        </Text>
        <Text size="base" tone="secondary">
          Explore the applications, design tokens, theme engine, UI components, icons, hooks, and
          utilities in this monorepo.
        </Text>
        <div className="portal-hero__actions">
          <Link to="/docs" className="rds-btn rds-btn--primary rds-btn--md">
            Browse Documentation
          </Link>
          <Link to="/playground" className="rds-btn rds-btn--secondary rds-btn--md">
            Open Playground
          </Link>
        </div>
      </div>

      <Card as="section" aria-label="Filter projects">
        <CardBody>
          <div className="portal-toolbar">
            <div className="portal-search">
              <SearchIcon size="sm" className="portal-search__icon" />
              <Input
                label="Search projects"
                placeholder="Search by name, description, or tag..."
                value={search.q}
                onChange={(event) => onSearchChange({ q: event.target.value })}
              />
            </div>

            <Select
              label="Category"
              value={search.category}
              onChange={(event) => onSearchChange({ category: event.target.value })}
              options={[
                { value: "all", label: "All categories" },
                ...projectCategories.map((category) => ({ value: category, label: category })),
              ]}
            />

            <Select
              label="Status"
              value={search.status}
              onChange={(event) => onSearchChange({ status: event.target.value })}
              options={[
                { value: "all", label: "All statuses" },
                ...projectStatuses.map((status) => ({ value: status, label: status })),
              ]}
            />
          </div>
        </CardBody>
      </Card>

      {filteredProjects.length === 0 ? (
        <Alert tone="info" title="No projects match your filters">
          <Text size="sm" tone="secondary">
            Try a different search term or reset the category and status filters.
          </Text>
          <div className="portal-empty-actions">
            <Button size="sm" variant="secondary" onClick={resetFilters}>
              Reset filters
            </Button>
          </div>
        </Alert>
      ) : (
        <div className="portal-grid" aria-label="Projects list">
          {filteredProjects.map((project) => (
            <Card key={project.id} as="article" className="portal-card">
              <CardHeader>
                <div className="portal-card__top">
                  <Text as="h2" size="lg" weight="semibold">
                    {project.name}
                  </Text>
                  <Badge tone={statusToneMap[project.status]}>{project.status}</Badge>
                </div>
                <Text size="xs" tone="muted">
                  {project.category}
                  {project.packageName ? ` · ${project.packageName}` : ""}
                </Text>
              </CardHeader>

              <CardBody>
                <Text size="sm" tone="secondary">
                  {project.description}
                </Text>
                <div className="portal-tags" aria-label={`${project.name} tags`}>
                  {project.tags.map((tag) => (
                    <Badge key={tag} tone="neutral">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </CardBody>

              <CardFooter>
                <Link
                  to="/projects/$projectId"
                  params={{ projectId: project.id }}
                  className="rds-btn rds-btn--primary rds-btn--sm"
                >
                  View details
                </Link>
                {project.externalHref && (
                  <a
                    href={project.externalHref}
                    target="_blank"
                    rel="noreferrer"
                    className="rds-btn rds-btn--secondary rds-btn--sm"
                  >
                    Launch app
                  </a>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
