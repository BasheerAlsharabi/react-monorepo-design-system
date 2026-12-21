import type { ThemePreference } from "@rds/theme";
import { useTheme } from "@rds/theme/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Dialog,
  DialogFooter,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
} from "@rds/ui";
import type { CardPadding } from "@rds/ui";
import { cn, isDefined } from "@rds/utils";
import { useState } from "react";

const rawPackages: Array<string | null | undefined> = [
  "@rds/tokens",
  "@rds/theme",
  "@rds/ui",
  "@rds/utils",
  null,
  "@rds/tsconfig (internal)",
  undefined,
];

const linkedPackages = rawPackages.filter(isDefined);
const themeOptions: ThemePreference[] = ["light", "dark", "system"];

export function App() {
  const [highlighted, setHighlighted] = useState(true);
  const [name, setName] = useState("");
  const [padding, setPadding] = useState<CardPadding>("md");
  const [dialogOpen, setDialogOpen] = useState(false);
  const { preference, resolvedTheme, setPreference } = useTheme();

  const nameError = name.trim().length === 1 ? "Enter at least 2 characters." : undefined;

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <Text as="h1" size="3xl" weight="bold">
            React Monorepo Design System
          </Text>
          <Text tone="secondary">
            Consumer app verifying workspace linking, public package <code>exports</code>, tokens,
            runtime theming, and accessible UI components.
          </Text>
        </div>

        <div className="theme-controls" role="group" aria-label="Theme preference">
          {themeOptions.map((option) => (
            <Button
              key={option}
              size="sm"
              variant={preference === option ? "primary" : "ghost"}
              aria-pressed={preference === option}
              onClick={() => setPreference(option)}
            >
              {option}
            </Button>
          ))}
        </div>
      </header>

      <Tabs defaultValue="overview">
        <TabList aria-label="Demo views">
          <Tab value="overview">Overview</Tab>
          <Tab value="interactive">Interactive</Tab>
          <Tab value="faq">Architecture FAQ</Tab>
        </TabList>

        <TabPanel value="overview">
          <Card
            as="section"
            padding={padding}
            highlighted={highlighted}
            aria-labelledby="workspace-status-heading"
          >
            <CardHeader>
              <Text as="h2" id="workspace-status-heading" size="xl" weight="semibold">
                Phase 6 — Advanced Components
              </Text>
              <Text size="sm" tone="muted">
                Active theme: <code>{resolvedTheme}</code> (preference: <code>{preference}</code>)
              </Text>
            </CardHeader>

            <CardBody>
              <Text size="sm" tone="secondary">
                Active workspace packages resolved via public API:
              </Text>
              <ul className="package-list">
                {linkedPackages.map((pkg) => (
                  <li key={pkg}>
                    <code>{pkg}</code>
                  </li>
                ))}
              </ul>

              <Input
                label="Your name"
                placeholder="Type your name..."
                hint="Used to preview Input validation states from @rds/ui."
                error={nameError}
                value={name}
                onChange={(event) => setName(event.target.value)}
              />

              <Select
                label="Card padding"
                value={padding}
                onChange={(event) => setPadding(event.target.value as CardPadding)}
                options={[
                  { value: "sm", label: "Small" },
                  { value: "md", label: "Medium (default)" },
                  { value: "lg", label: "Large" },
                ]}
              />

              <Text size="sm" tone="secondary">
                Computed className:{" "}
                <code>{cn("status-card", { "status-card--highlighted": highlighted })}</code>
              </Text>
            </CardBody>

            <CardFooter>
              <Button variant="secondary" onClick={() => setHighlighted((prev) => !prev)}>
                Toggle highlight ({highlighted ? "on" : "off"})
              </Button>
              <Button variant="ghost" onClick={() => setName("")} disabled={name.length === 0}>
                Clear input
              </Button>
            </CardFooter>
          </Card>
        </TabPanel>

        <TabPanel value="interactive">
          <Card as="section" aria-label="Interactive controls">
            <CardHeader>
              <Text as="h2" size="xl" weight="semibold">
                Dialog &amp; Popover
              </Text>
              <Text size="sm" tone="muted">
                Keyboard navigation, Escape dismissal, and focus restoration.
              </Text>
            </CardHeader>

            <CardFooter>
              <Button onClick={() => setDialogOpen(true)}>Open dialog</Button>
              <Popover>
                <PopoverTrigger>Show popover</PopoverTrigger>
                <PopoverContent>
                  <Text size="sm">
                    Press <code>Escape</code> or click outside to close and return focus.
                  </Text>
                </PopoverContent>
              </Popover>
            </CardFooter>
          </Card>
        </TabPanel>

        <TabPanel value="faq">
          <Accordion type="single" defaultValue={["tokens"]}>
            <AccordionItem value="tokens">
              <AccordionTrigger>Why separate @rds/tokens and @rds/theme?</AccordionTrigger>
              <AccordionContent>
                Static primitive/semantic tokens stay framework-agnostic, while runtime theme
                switching and optional React context live in <code>@rds/theme</code>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="exports">
              <AccordionTrigger>Why avoid TypeScript path aliases to src?</AccordionTrigger>
              <AccordionContent>
                Consuming built <code>dist/</code> artifacts through package <code>exports</code>{" "}
                catches broken entry points and missing declarations before publishing.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </TabPanel>
      </Tabs>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Reset preferences?"
        description="This resets the demo input and card highlight back to defaults."
      >
        <Text size="sm" tone="secondary">
          You can press Escape, click outside, or use the buttons below.
        </Text>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              setName("");
              setHighlighted(true);
              setPadding("md");
              setDialogOpen(false);
            }}
          >
            Reset demo
          </Button>
        </DialogFooter>
      </Dialog>
    </main>
  );
}
