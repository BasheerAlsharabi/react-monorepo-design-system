import { Alert, Badge, Card, CardBody, CardFooter, CardHeader, Text } from "@rds/ui";
import type { BadgeTone } from "@rds/ui";
import { Link } from "@tanstack/react-router";
import { getProjectById, type ProjectStatus } from "../data/projects";

const statusToneMap: Record<ProjectStatus, BadgeTone> = {
  stable: "success",
  beta: "warning",
  planned: "neutral",
};

export function ProjectDetail({ projectId }: { projectId: string }) {
  const project = getProjectById(projectId);

  if (!project) {
    return (
      <section className="portal-page" aria-labelledby="missing-project-heading">
        <Alert tone="warning" title="Project not found">
          <Text as="h1" id="missing-project-heading" size="xl" weight="semibold">
            No project matches &ldquo;{projectId}&rdquo;
          </Text>
          <Text size="sm" tone="secondary">
            Return to the portal to browse available apps and packages.
          </Text>
          <div className="portal-empty-actions">
            <Link to="/" className="rds-btn rds-btn--primary rds-btn--sm">
              Back to portal
            </Link>
          </div>
        </Alert>
      </section>
    );
  }

  return (
    <section className="portal-page" aria-labelledby="project-detail-heading">
      <div>
        <Link to="/" className="rds-btn rds-btn--ghost rds-btn--sm">
          ← Back to Projects
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="portal-card__top">
            <Text as="h1" id="project-detail-heading" size="2xl" weight="bold">
              {project.name}
            </Text>
            <Badge tone={statusToneMap[project.status]}>{project.status}</Badge>
          </div>
          <Text size="sm" tone="muted">
            {project.category}
            {project.packageName ? ` · ${project.packageName}` : ""}
          </Text>
        </CardHeader>

        <CardBody>
          <Text tone="secondary">{project.description}</Text>

          <div className="portal-tags">
            {project.tags.map((tag) => (
              <Badge key={tag} tone="neutral">
                #{tag}
              </Badge>
            ))}
          </div>

          <pre className="docs-code">{project.importExample}</pre>
        </CardBody>

        <CardFooter>
          <Link to="/docs" className="rds-btn rds-btn--primary rds-btn--sm">
            Open Docs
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
    </section>
  );
}
