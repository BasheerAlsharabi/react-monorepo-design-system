import { Alert, Text } from "@rds/ui";
import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <section className="portal-page" aria-labelledby="not-found-heading">
      <Alert tone="danger" title="404 — Page not found">
        <Text as="h1" id="not-found-heading" size="xl" weight="semibold">
          We couldn&rsquo;t find that route
        </Text>
        <Text size="sm" tone="secondary">
          The page you requested does not exist in the portal.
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
