import { Alert, Button, Card, CardBody, CardHeader, Select, Switch, Text } from "@rds/ui";
import type { ButtonVariant } from "@rds/ui";
import { useState } from "react";

const standaloneUrl =
  typeof import.meta.env.VITE_PLAYGROUND_URL === "string" &&
  import.meta.env.VITE_PLAYGROUND_URL.trim().length > 0
    ? import.meta.env.VITE_PLAYGROUND_URL.trim()
    : undefined;

export function PlaygroundHub() {
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [loading, setLoading] = useState(false);

  return (
    <section className="portal-page" aria-labelledby="playground-hub-heading">
      <Text as="h1" id="playground-hub-heading" size="2xl" weight="bold">
        Interactive Playground
      </Text>
      <Text size="sm" tone="secondary">
        Quick preview of live <code>@rds/ui</code> controls right inside the portal.
      </Text>

      <Card>
        <CardHeader>
          <Text as="h2" size="lg" weight="semibold">
            Quick Button Sandbox
          </Text>
        </CardHeader>
        <CardBody>
          <div className="portal-toolbar">
            <Select
              label="Variant"
              value={variant}
              onChange={(event) => setVariant(event.target.value as ButtonVariant)}
              options={[
                { value: "primary", label: "primary" },
                { value: "secondary", label: "secondary" },
                { value: "ghost", label: "ghost" },
                { value: "danger", label: "danger" },
              ]}
            />
            <Switch label="Loading state" checked={loading} onCheckedChange={setLoading} />
          </div>

          <div className="portal-stage">
            <Button variant={variant} loading={loading}>
              Preview Button
            </Button>
          </div>

          <pre className="docs-code">
            {`<Button variant="${variant}"${loading ? " loading" : ""}>Preview Button</Button>`}
          </pre>

          {standaloneUrl ? (
            <a
              href={standaloneUrl}
              target="_blank"
              rel="noreferrer"
              className="rds-btn rds-btn--secondary rds-btn--sm"
            >
              Open full 16-component Playground
            </a>
          ) : (
            <Alert tone="info" title="Standalone Playground App">
              <Text size="sm" tone="secondary">
                Run <code>pnpm --filter @rds/playground dev</code> locally or set{" "}
                <code>VITE_PLAYGROUND_URL</code> in production to link directly to the full
                16-component playground.
              </Text>
            </Alert>
          )}
        </CardBody>
      </Card>
    </section>
  );
}
