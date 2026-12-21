export type PropDoc = {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
};

export type ComponentDoc = {
  name: string;
  group: "Core" | "Forms" | "Layout" | "Interaction" | "Feedback";
  summary: string;
  a11y: string;
  usage: string;
  props: PropDoc[];
};

export const componentDocs: ComponentDoc[] = [
  {
    name: "Button",
    group: "Core",
    summary: "Triggers actions with semantic variants, sizes, and loading/disabled states.",
    a11y: 'Defaults to type="button", sets aria-busy when loading, exposes :focus-visible ring.',
    usage: `<Button variant="primary" size="md" onClick={handleSave}>Save</Button>`,
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "ghost" | "danger"',
        defaultValue: '"primary"',
        description: "Visual emphasis level.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Padding and minimum height.",
      },
      {
        name: "loading",
        type: "boolean",
        defaultValue: "false",
        description: "Disables button, marks aria-busy, and renders spinner.",
      },
    ],
  },
  {
    name: "Text",
    group: "Core",
    summary: "Token-driven typography primitive with constrained semantic elements.",
    a11y: "Uses logical text-align (start/center/end) for RTL/LTR compatibility.",
    usage: `<Text as="h2" size="xl" weight="semibold" tone="primary">Heading</Text>`,
    props: [
      {
        name: "as",
        type: '"p" | "span" | "label" | "h1" | "h2" | "h3" | "div"',
        defaultValue: '"p"',
        description: "Rendered semantic HTML tag.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl"',
        defaultValue: '"base"',
        description: "Type scale token.",
      },
      {
        name: "tone",
        type: '"primary" | "secondary" | "muted" | "success" | "warning" | "danger" | "info"',
        defaultValue: '"primary"',
        description: "Semantic color token.",
      },
    ],
  },
  {
    name: "Input",
    group: "Forms",
    summary: "Labeled text field with hint and validation error wiring.",
    a11y: "Auto-generates id with useId(), links hint/error via aria-describedby, renders role='alert'.",
    usage: `<Input label="Email" hint="Work email" error={error} />`,
    props: [
      { name: "label", type: "string", defaultValue: "—", description: "Associated <label> text." },
      { name: "hint", type: "string", defaultValue: "—", description: "Helper text linked by id." },
      {
        name: "error",
        type: "string",
        defaultValue: "—",
        description: "Error text setting aria-invalid and role='alert'.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Field size.",
      },
    ],
  },
  {
    name: "Select",
    group: "Forms",
    summary: "Accessible native <select> wrapper aligned with Input semantics.",
    a11y: "Native keyboard navigation, typeahead, mobile picker, and aria-describedby error support.",
    usage: `<Select label="Role" options={[{ value: "dev", label: "Developer" }]} />`,
    props: [
      {
        name: "options",
        type: "SelectOption[]",
        defaultValue: "—",
        description: "List of options.",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: "—",
        description: "Disabled empty option.",
      },
      {
        name: "error",
        type: "string",
        defaultValue: "—",
        description: "Validation error message.",
      },
    ],
  },
  {
    name: "Card",
    group: "Layout",
    summary: "Composable surface container with Header, Body, and Footer slots.",
    a11y: "Supports semantic as='section' | 'article' with aria-label or aria-labelledby.",
    usage: `<Card variant="default" padding="md"><CardHeader>Title</CardHeader><CardBody>Content</CardBody></Card>`,
    props: [
      {
        name: "variant",
        type: '"default" | "subtle" | "elevated"',
        defaultValue: '"default"',
        description: "Surface and shadow treatment.",
      },
      {
        name: "padding",
        type: '"none" | "sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Internal spacing token.",
      },
      {
        name: "highlighted",
        type: "boolean",
        defaultValue: "false",
        description: "Highlights border using primary action token.",
      },
    ],
  },
  {
    name: "Dialog",
    group: "Interaction",
    summary: "Controlled modal dialog using native <dialog> with safe fallback.",
    a11y: "Links title/description via ARIA, supports Escape & backdrop close, restores previous focus.",
    usage: `<Dialog open={open} onOpenChange={setOpen} title="Confirm">Body</Dialog>`,
    props: [
      { name: "open", type: "boolean", defaultValue: "—", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "—",
        description: "Called on close button, Escape, or backdrop click.",
      },
      {
        name: "closeOnEscape",
        type: "boolean",
        defaultValue: "true",
        description: "Closes dialog on Escape.",
      },
      {
        name: "closeOnBackdropClick",
        type: "boolean",
        defaultValue: "true",
        description: "Closes dialog on backdrop click.",
      },
    ],
  },
  {
    name: "Tabs",
    group: "Interaction",
    summary: "Compound tabbed interface with controlled and uncontrolled modes.",
    a11y: "Roving tabIndex with ArrowRight/ArrowLeft/Home/End skipping disabled tabs.",
    usage: `<Tabs defaultValue="a"><TabList><Tab value="a">A</Tab></TabList><TabPanel value="a">Panel</TabPanel></Tabs>`,
    props: [
      { name: "value", type: "string", defaultValue: "—", description: "Controlled active tab." },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: '""',
        description: "Initial active tab.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "—",
        description: "Change callback.",
      },
    ],
  },
  {
    name: "Accordion",
    group: "Interaction",
    summary: "Expandable disclosure sections in single or multiple mode.",
    a11y: "Links triggers and regions via aria-expanded and aria-controls.",
    usage: `<Accordion type="single"><AccordionItem value="1"><AccordionTrigger>Q</AccordionTrigger><AccordionContent>A</AccordionContent></AccordionItem></Accordion>`,
    props: [
      {
        name: "type",
        type: '"single" | "multiple"',
        defaultValue: '"single"',
        description: "Controls whether multiple panels stay open.",
      },
      {
        name: "defaultValue",
        type: "string[]",
        defaultValue: "[]",
        description: "Initially expanded item values.",
      },
    ],
  },
  {
    name: "Popover",
    group: "Interaction",
    summary: "Anchored floating panel for lightweight contextual UI.",
    a11y: "aria-expanded + aria-haspopup='dialog', Escape restores trigger focus, outside click closes.",
    usage: `<Popover><PopoverTrigger>Info</PopoverTrigger><PopoverContent>Details</PopoverContent></Popover>`,
    props: [
      {
        name: "align",
        type: '"start" | "end"',
        defaultValue: '"start"',
        description: "Inline edge.",
      },
      {
        name: "side",
        type: '"bottom" | "top"',
        defaultValue: '"bottom"',
        description: "Placement side.",
      },
    ],
  },
  {
    name: "Badge",
    group: "Core",
    summary: "Compact status or metadata pill driven by semantic tones.",
    a11y: "Uses semantic foreground/background status tokens for readable contrast.",
    usage: `<Badge tone="success">stable</Badge>`,
    props: [
      {
        name: "tone",
        type: '"neutral" | "info" | "success" | "warning" | "danger"',
        defaultValue: '"neutral"',
        description: "Semantic status tone.",
      },
    ],
  },
  {
    name: "Divider",
    group: "Layout",
    summary: "Subtle horizontal or vertical structural separator.",
    a11y: "Uses native <hr> with explicit aria-orientation.",
    usage: `<Divider orientation="horizontal" />`,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "Separator axis.",
      },
    ],
  },
  {
    name: "Alert",
    group: "Feedback",
    summary: "Contextual status or error message banner.",
    a11y: "Maps warning/danger to role='alert' and info/success to role='status'.",
    usage: `<Alert tone="danger" title="Error">Request failed.</Alert>`,
    props: [
      {
        name: "tone",
        type: '"info" | "success" | "warning" | "danger"',
        defaultValue: '"info"',
        description: "Semantic tone and ARIA live region role.",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        description: "Optional banner heading.",
      },
    ],
  },
  {
    name: "Spinner",
    group: "Feedback",
    summary: "Animated circular progress indicator.",
    a11y: "Uses role='status' with customizable aria-label and honors prefers-reduced-motion.",
    usage: `<Spinner size="sm" label="Loading members" />`,
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Diameter.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: '"Loading..."',
        description: "Accessible status label.",
      },
    ],
  },
  {
    name: "Skeleton",
    group: "Feedback",
    summary: "Placeholder block displayed while content loads.",
    a11y: "Marked aria-hidden='true' and disables pulse animation under prefers-reduced-motion.",
    usage: `<Skeleton width="100%" height="2.25rem" />`,
    props: [
      {
        name: "width",
        type: "string | number",
        defaultValue: '"100%"',
        description: "Block width.",
      },
      {
        name: "height",
        type: "string | number",
        defaultValue: '"1rem"',
        description: "Block height.",
      },
      {
        name: "rounded",
        type: "boolean",
        defaultValue: "false",
        description: "Pill/circle radius.",
      },
    ],
  },
  {
    name: "Checkbox",
    group: "Forms",
    summary: "Labeled native checkbox with optional helper text.",
    a11y: "Auto-generates id with useId() and links hint via aria-describedby.",
    usage: `<Checkbox label="Accept terms" hint="Required" />`,
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        description: "Associated <label> text.",
      },
      {
        name: "hint",
        type: "string",
        defaultValue: "—",
        description: "Optional helper text.",
      },
    ],
  },
  {
    name: "Switch",
    group: "Forms",
    summary: "Accessible toggle control for binary settings.",
    a11y: "Uses role='switch' with aria-checked and :focus-visible outline.",
    usage: `<Switch label="Compact rows" checked={compact} onCheckedChange={setCompact} />`,
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        description: "Associated <label> text.",
      },
      {
        name: "checked",
        type: "boolean",
        defaultValue: "—",
        description: "Controlled toggle state.",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        defaultValue: "—",
        description: "Callback invoked on toggle.",
      },
    ],
  },
];
