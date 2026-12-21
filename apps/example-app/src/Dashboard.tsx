import {
  AlertCircleIcon,
  ChevronDownIcon,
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
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnFiltersState,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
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

const columnHelper = createColumnHelper<RegistryItem>();

const columns = [
  columnHelper.display({
    id: "select",
    enableSorting: false,
    enableHiding: false,
    header: ({ table }) => (
      <Checkbox
        label="Select page"
        checked={table.getIsAllPageRowsSelected()}
        onChange={table.getToggleAllPageRowsSelectedHandler()}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        label={`Select ${row.original.name}`}
        checked={row.getIsSelected()}
        onChange={row.getToggleSelectedHandler()}
      />
    ),
  }),
  columnHelper.accessor("name", {
    header: "Component",
    enableHiding: false,
    cell: (info) => <strong>{info.getValue()}</strong>,
  }),
  columnHelper.accessor("group", {
    header: "Group",
    filterFn: "equalsString",
  }),
  columnHelper.accessor("status", {
    header: "Status",
    filterFn: "equalsString",
    cell: (info) => {
      const value = info.getValue();
      return <Badge tone={statusTone[value]}>{value}</Badge>;
    },
  }),
  columnHelper.accessor("a11y", {
    header: "Accessibility",
  }),
];

export function Dashboard() {
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 4 });
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [viewState, setViewState] = useState<DataViewState>("ready");
  const [compact, setCompact] = useState(false);

  const tableData = viewState === "empty" ? [] : registryItems;

  const table = useReactTable({
    data: tableData,
    columns,
    state: {
      globalFilter,
      columnFilters,
      sorting,
      pagination,
      rowSelection,
      columnVisibility,
    },
    getRowId: (row) => row.id,
    enableRowSelection: true,
    onGlobalFilterChange: (updater) => {
      setGlobalFilter(updater);
      setPagination((prev) => ({ ...prev, pageIndex: 0 }));
    },
    onColumnFiltersChange: (updater) => {
      setColumnFilters(updater);
      setPagination((prev) => ({ ...prev, pageIndex: 0 }));
    },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    globalFilterFn: (row, _columnId, filterValue: string) => {
      const query = filterValue.trim().toLowerCase();
      if (!query) {
        return true;
      }
      return (
        row.original.name.toLowerCase().includes(query) ||
        row.original.group.toLowerCase().includes(query)
      );
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const statusFilter = (table.getColumn("status")?.getFilterValue() as string | undefined) ?? "all";
  const groupFilter = (table.getColumn("group")?.getFilterValue() as string | undefined) ?? "all";

  const filteredCount = table.getFilteredRowModel().rows.length;
  const pageCount = Math.max(1, table.getPageCount());
  const currentPage = table.getState().pagination.pageIndex + 1;
  const selectedCount = Object.keys(rowSelection).length;

  const resetFilters = () => {
    setGlobalFilter("");
    setColumnFilters([]);
    setSorting([]);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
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
              Powered by TanStack Table: sorting, filtering, pagination, row selection, and column
              visibility.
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
              value={globalFilter}
              onChange={(event) => table.setGlobalFilter(event.target.value)}
            />
          </div>

          <Select
            label="Status"
            value={statusFilter}
            onChange={(event) =>
              table
                .getColumn("status")
                ?.setFilterValue(event.target.value === "all" ? undefined : event.target.value)
            }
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
            onChange={(event) =>
              table
                .getColumn("group")
                ?.setFilterValue(event.target.value === "all" ? undefined : event.target.value)
            }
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

        <div className="dash-columns" role="group" aria-label="Toggle columns">
          <Text size="xs" tone="muted">
            Columns:
          </Text>
          {table
            .getAllLeafColumns()
            .filter((column) => column.getCanHide())
            .map((column) => (
              <Checkbox
                key={column.id}
                label={
                  typeof column.columnDef.header === "string" ? column.columnDef.header : column.id
                }
                checked={column.getIsVisible()}
                onChange={column.getToggleVisibilityHandler()}
              />
            ))}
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

        {(viewState === "ready" || viewState === "empty") && filteredCount === 0 && (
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

        {viewState === "ready" && filteredCount > 0 && (
          <>
            <div className="dash-table-wrap">
              <table className={cn("dash-table", { "dash-table--compact": compact })}>
                <thead>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => {
                        const sortState = header.column.getIsSorted();
                        const ariaSort =
                          sortState === "asc"
                            ? "ascending"
                            : sortState === "desc"
                              ? "descending"
                              : header.column.getCanSort()
                                ? "none"
                                : undefined;

                        return (
                          <th key={header.id} aria-sort={ariaSort}>
                            {header.isPlaceholder ? null : header.column.getCanSort() ? (
                              <button
                                type="button"
                                className="dash-sort-btn"
                                onClick={header.column.getToggleSortingHandler()}
                              >
                                {flexRender(header.column.columnDef.header, header.getContext())}
                                <ChevronDownIcon
                                  size="sm"
                                  className={cn("dash-sort-icon", {
                                    "dash-sort-icon--asc": sortState === "asc",
                                    "dash-sort-icon--active": Boolean(sortState),
                                  })}
                                />
                              </button>
                            ) : (
                              flexRender(header.column.columnDef.header, header.getContext())
                            )}
                          </th>
                        );
                      })}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {table.getRowModel().rows.map((row) => (
                    <tr key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="dash-pagination">
              <Text size="sm" tone="muted">
                Showing {table.getRowModel().rows.length} of {filteredCount} items
                {selectedCount > 0 ? ` (${selectedCount} selected)` : ""}
              </Text>

              <div className="dash-pagination__controls">
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={!table.getCanPreviousPage()}
                  onClick={() => table.previousPage()}
                >
                  <ChevronLeftIcon size="sm" />
                  Previous
                </Button>
                <Text size="sm">
                  Page {currentPage} of {pageCount}
                </Text>
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={!table.getCanNextPage()}
                  onClick={() => table.nextPage()}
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
