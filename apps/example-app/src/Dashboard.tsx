import {
  AlertCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  RefreshIcon,
  SearchIcon,
} from "@rds/icons";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  Divider,
  Input,
  Select,
  Skeleton,
  Spinner,
  Switch,
  Text,
} from "@rds/ui";
import type { BadgeTone } from "@rds/ui";
import { cn } from "@rds/utils";
import { useState } from "react";

type ComponentStatus = "stable" | "beta" | "planned";
type ComponentGroup = "Core" | "Forms" | "Layout" | "Interaction" | "Feedback";
type DataViewState = "ready" | "loading" | "error" | "empty";

type RegistryItem = {
  id: string;
  name: string;
  group: ComponentGroup;
  pkg: string;
  status: ComponentStatus;
  a11y: string;
};

const registryItems: RegistryItem[] = [
  {
    id: "button",
    name: "Button",
    group: "Core",
    pkg: "@rds/ui",
    status: "stable",
    a11y: "WCAG AA",
  },
  { id: "text", name: "Text", group: "Core", pkg: "@rds/ui", status: "stable", a11y: "RTL Ready" },
  {
    id: "badge",
    name: "Badge",
    group: "Core",
    pkg: "@rds/ui",
    status: "stable",
    a11y: "Contrast AA",
  },
  {
    id: "divider",
    name: "Divider",
    group: "Layout",
    pkg: "@rds/ui",
    status: "stable",
    a11y: "Separator",
  },
  {
    id: "card",
    name: "Card",
    group: "Layout",
    pkg: "@rds/ui",
    status: "stable",
    a11y: "Landmarks",
  },
  {
    id: "input",
    name: "Input",
    group: "Forms",
    pkg: "@rds/ui",
    status: "stable",
    a11y: "DescribedBy",
  },
  {
    id: "select",
    name: "Select",
    group: "Forms",
    pkg: "@rds/ui",
    status: "stable",
    a11y: "Native",
  },
  {
    id: "checkbox",
    name: "Checkbox",
    group: "Forms",
    pkg: "@rds/ui",
    status: "beta",
    a11y: "Labeled",
  },
  {
    id: "switch",
    name: "Switch",
    group: "Forms",
    pkg: "@rds/ui",
    status: "beta",
    a11y: "role=switch",
  },
  {
    id: "dialog",
    name: "Dialog",
    group: "Interaction",
    pkg: "@rds/ui",
    status: "stable",
    a11y: "Focus Restore",
  },
  {
    id: "tabs",
    name: "Tabs",
    group: "Interaction",
    pkg: "@rds/ui",
    status: "stable",
    a11y: "Roving Tab",
  },
  {
    id: "alert",
    name: "Alert",
    group: "Feedback",
    pkg: "@rds/ui",
    status: "beta",
    a11y: "Live Region",
  },
];

const statusTone: Record<ComponentStatus, BadgeTone> = {
  stable: "success",
  beta: "warning",
  planned: "neutral",
};

const PAGE_SIZE = 4;

export function Dashboard() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [groupFilter, setGroupFilter] = useState<string>("all");
  const [page, setPage] = useState(1);
  const [viewState, setViewState] = useState<DataViewState>("ready");
  const [compact, setCompact] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems =
    viewState === "empty"
      ? []
      : registryItems.filter((item) => {
          const matchesQuery =
            !normalizedQuery ||
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.group.toLowerCase().includes(normalizedQuery);
          const matchesStatus = statusFilter === "all" || item.status === statusFilter;
          const matchesGroup = groupFilter === "all" || item.group === groupFilter;
          return matchesQuery && matchesStatus && matchesGroup;
        });

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedItems = filteredItems.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetFilters = () => {
    setQuery("");
    setStatusFilter("all");
    setGroupFilter("all");
    setPage(1);
    setViewState("ready");
  };

  return (
    <Card as="section" aria-labelledby="dashboard-heading">
      <CardHeader>
        <div className="dash-header-row">
          <div>
            <Text as="h2" id="dashboard-heading" size="xl" weight="semibold">
              Component Registry Dashboard
            </Text>
            <Text size="sm" tone="muted">
              Search, filter, paginate, and inspect Loading / Error / Empty states.
            </Text>
          </div>
          <Switch label="Compact rows" checked={compact} onCheckedChange={setCompact} />
        </div>
      </CardHeader>

      <CardBody>
        <div className="dash-toolbar">
          <div className="dash-search">
            <SearchIcon size="sm" className="dash-search__icon" />
            <Input
              label="Search components"
              placeholder="Search by name or group..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
            />
          </div>

          <Select
            label="Status"
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setPage(1);
            }}
            options={[
              { value: "all", label: "All statuses" },
              { value: "stable", label: "stable" },
              { value: "beta", label: "beta" },
              { value: "planned", label: "planned" },
            ]}
          />

          <Select
            label="Group"
            value={groupFilter}
            onChange={(event) => {
              setGroupFilter(event.target.value);
              setPage(1);
            }}
            options={[
              { value: "all", label: "All groups" },
              { value: "Core", label: "Core" },
              { value: "Forms", label: "Forms" },
              { value: "Layout", label: "Layout" },
              { value: "Interaction", label: "Interaction" },
              { value: "Feedback", label: "Feedback" },
            ]}
          />

          <Select
            label="Simulate state"
            value={viewState}
            onChange={(event) => setViewState(event.target.value as DataViewState)}
            options={[
              { value: "ready", label: "Ready" },
              { value: "loading", label: "Loading" },
              { value: "error", label: "Error" },
              { value: "empty", label: "Empty" },
            ]}
          />
        </div>

        <Divider />

        {viewState === "loading" && (
          <div className="dash-loading" aria-label="Loading component registry">
            <div className="dash-loading__status">
              <Spinner size="sm" label="Loading components" />
              <Text size="sm" tone="muted">
                Fetching component metadata...
              </Text>
            </div>
            <Skeleton height="2.25rem" />
            <Skeleton height="2.25rem" />
            <Skeleton height="2.25rem" />
          </div>
        )}

        {viewState === "error" && (
          <Alert tone="danger" title="Failed to load registry data">
            <div className="dash-error-row">
              <AlertCircleIcon size="sm" />
              <Text size="sm">Simulated network error. Please retry to restore the table.</Text>
            </div>
            <div className="dash-error-actions">
              <Button size="sm" variant="secondary" onClick={() => setViewState("ready")}>
                <RefreshIcon size="sm" />
                Retry
              </Button>
            </div>
          </Alert>
        )}

        {(viewState === "ready" || viewState === "empty") && filteredItems.length === 0 && (
          <Alert tone="info" title="No matching components">
            <Text size="sm" tone="secondary">
              Try clearing your search query or changing the selected filters.
            </Text>
            <div className="dash-error-actions">
              <Button size="sm" variant="secondary" onClick={resetFilters}>
                Reset filters
              </Button>
            </div>
          </Alert>
        )}

        {viewState === "ready" && filteredItems.length > 0 && (
          <>
            <div className="dash-table-wrap">
              <table className={cn("dash-table", { "dash-table--compact": compact })}>
                <thead>
                  <tr>
                    <th>Select</th>
                    <th>Component</th>
                    <th>Group</th>
                    <th>Status</th>
                    <th>Accessibility</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <Checkbox
                          label={`Select ${item.name}`}
                          checked={selectedIds.includes(item.id)}
                          onChange={() => toggleRow(item.id)}
                        />
                      </td>
                      <td>
                        <strong>{item.name}</strong>
                      </td>
                      <td>{item.group}</td>
                      <td>
                        <Badge tone={statusTone[item.status]}>{item.status}</Badge>
                      </td>
                      <td>{item.a11y}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="dash-pagination">
              <Text size="sm" tone="muted">
                Showing {pagedItems.length} of {filteredItems.length} items
                {selectedIds.length > 0 ? ` (${selectedIds.length} selected)` : ""}
              </Text>

              <div className="dash-pagination__controls">
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={safePage <= 1}
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                >
                  <ChevronLeftIcon size="sm" />
                  Previous
                </Button>
                <Text size="sm">
                  Page {safePage} of {totalPages}
                </Text>
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                >
                  Next
                  <ChevronRightIcon size="sm" />
                </Button>
              </div>
            </div>
          </>
        )}
      </CardBody>
    </Card>
  );
}
