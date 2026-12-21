import type { ThemePreference } from "@rds/theme";
import { useTheme } from "@rds/theme/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  Dialog,
  DialogFooter,
  Divider,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  Skeleton,
  Spinner,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
} from "@rds/ui";
import type {
  AlertTone,
  BadgeTone,
  ButtonSize,
  ButtonVariant,
  CardPadding,
  CardVariant,
  InputSize,
  SpinnerSize,
  TextAlign,
  TextSize,
  TextTone,
  TextWeight,
} from "@rds/ui";
import { useState } from "react";

type ComponentKey =
  | "Button"
  | "Text"
  | "Input"
  | "Select"
  | "Card"
  | "Dialog"
  | "Tabs"
  | "Accordion"
  | "Popover"
  | "Badge"
  | "Divider"
  | "Alert"
  | "Spinner"
  | "Skeleton"
  | "Checkbox"
  | "Switch";

const componentOptions: Array<{ value: ComponentKey; label: string }> = [
  { value: "Button", label: "Button" },
  { value: "Text", label: "Text" },
  { value: "Input", label: "Input" },
  { value: "Select", label: "Select" },
  { value: "Card", label: "Card" },
  { value: "Dialog", label: "Dialog" },
  { value: "Tabs", label: "Tabs" },
  { value: "Accordion", label: "Accordion" },
  { value: "Popover", label: "Popover" },
  { value: "Badge", label: "Badge" },
  { value: "Divider", label: "Divider" },
  { value: "Alert", label: "Alert" },
  { value: "Spinner", label: "Spinner" },
  { value: "Skeleton", label: "Skeleton" },
  { value: "Checkbox", label: "Checkbox" },
  { value: "Switch", label: "Switch" },
];

const themeOptions: ThemePreference[] = ["light", "dark", "system"];

export function App() {
  const { preference, setPreference } = useTheme();
  const [selected, setSelected] = useState<ComponentKey>("Button");

  // Button
  const [btnVariant, setBtnVariant] = useState<ButtonVariant>("primary");
  const [btnSize, setBtnSize] = useState<ButtonSize>("md");
  const [btnLabel, setBtnLabel] = useState("Click me");
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);

  // Text
  const [textSize, setTextSize] = useState<TextSize>("xl");
  const [textWeight, setTextWeight] = useState<TextWeight>("semibold");
  const [textTone, setTextTone] = useState<TextTone>("primary");
  const [textAlign, setTextAlign] = useState<TextAlign>("start");

  // Input / Select
  const [inputSize, setInputSize] = useState<InputSize>("md");
  const [inputLabel, setInputLabel] = useState("Project name");
  const [inputError, setInputError] = useState("");
  const [inputDisabled, setInputDisabled] = useState(false);

  // Card
  const [cardVariant, setCardVariant] = useState<CardVariant>("default");
  const [cardPadding, setCardPadding] = useState<CardPadding>("md");
  const [cardHighlighted, setCardHighlighted] = useState(false);

  // Dialog
  const [dialogOpen, setDialogOpen] = useState(false);
  const [closeOnEscape, setCloseOnEscape] = useState(true);

  // Accordion
  const [accordionType, setAccordionType] = useState<"single" | "multiple">("single");

  // Badge / Alert
  const [badgeTone, setBadgeTone] = useState<BadgeTone>("success");
  const [badgeLabel, setBadgeLabel] = useState("stable");
  const [alertTone, setAlertTone] = useState<AlertTone>("info");
  const [alertTitle, setAlertTitle] = useState("Heads up");

  // Divider / Spinner / Skeleton
  const [dividerOrientation, setDividerOrientation] = useState<"horizontal" | "vertical">(
    "horizontal",
  );
  const [spinnerSize, setSpinnerSize] = useState<SpinnerSize>("md");
  const [skeletonRounded, setSkeletonRounded] = useState(false);

  // Checkbox / Switch
  const [checkHint, setCheckHint] = useState("Optional helper text");
  const [switchChecked, setSwitchChecked] = useState(false);

  const snippet = (() => {
    switch (selected) {
      case "Button":
        return `<Button variant="${btnVariant}" size="${btnSize}"${btnLoading ? " loading" : ""}${btnDisabled ? " disabled" : ""}>${btnLabel}</Button>`;
      case "Text":
        return `<Text size="${textSize}" weight="${textWeight}" tone="${textTone}" align="${textAlign}">\n  Design tokens keep typography consistent.\n</Text>`;
      case "Input":
        return `<Input label="${inputLabel}" size="${inputSize}"${inputError ? ` error="${inputError}"` : ""}${inputDisabled ? " disabled" : ""} />`;
      case "Select":
        return `<Select\n  label="${inputLabel}"\n  size="${inputSize}"${inputError ? `\n  error="${inputError}"` : ""}${inputDisabled ? "\n  disabled" : ""}\n  options={[{ value: "a", label: "Option A" }]}\n/>`;
      case "Card":
        return `<Card variant="${cardVariant}" padding="${cardPadding}"${cardHighlighted ? " highlighted" : ""}>...</Card>`;
      case "Dialog":
        return `<Dialog open={open} onOpenChange={setOpen} title="Preview" closeOnEscape={${String(closeOnEscape)}}>...</Dialog>`;
      case "Tabs":
        return `<Tabs defaultValue="one">\n  <TabList>\n    <Tab value="one">One</Tab>\n    <Tab value="two">Two</Tab>\n  </TabList>\n  <TabPanel value="one">...</TabPanel>\n</Tabs>`;
      case "Accordion":
        return `<Accordion type="${accordionType}">\n  <AccordionItem value="1">\n    <AccordionTrigger>Item 1</AccordionTrigger>\n    <AccordionContent>...</AccordionContent>\n  </AccordionItem>\n</Accordion>`;
      case "Popover":
        return `<Popover>\n  <PopoverTrigger>Open Popover</PopoverTrigger>\n  <PopoverContent>...</PopoverContent>\n</Popover>`;
      case "Badge":
        return `<Badge tone="${badgeTone}">${badgeLabel}</Badge>`;
      case "Divider":
        return `<Divider orientation="${dividerOrientation}" />`;
      case "Alert":
        return `<Alert tone="${alertTone}" title="${alertTitle}">\n  Contextual feedback banner.\n</Alert>`;
      case "Spinner":
        return `<Spinner size="${spinnerSize}" label="Loading..." />`;
      case "Skeleton":
        return `<Skeleton width="12rem" height="1.5rem"${skeletonRounded ? " rounded" : ""} />`;
      case "Checkbox":
        return `<Checkbox label="Accept terms"${checkHint ? ` hint="${checkHint}"` : ""} />`;
      case "Switch":
        return `<Switch label="Enable feature" checked={${String(switchChecked)}} onCheckedChange={setChecked} />`;
    }
  })();

  return (
    <main className="pg-shell">
      <header className="pg-header">
        <div>
          <Text as="h1" size="2xl" weight="bold">
            RDS Playground
          </Text>
          <Text size="sm" tone="secondary">
            Interactively tune props across all 16 @rds/ui components against public package
            exports.
          </Text>
        </div>

        <div className="pg-theme-group" role="group" aria-label="Theme preference">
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

      <div className="pg-grid">
        <Card>
          <CardHeader>
            <Text as="h2" size="lg" weight="semibold">
              {selected} Preview
            </Text>
          </CardHeader>
          <CardBody>
            <div className="pg-stage">
              {selected === "Button" && (
                <Button
                  variant={btnVariant}
                  size={btnSize}
                  loading={btnLoading}
                  disabled={btnDisabled}
                >
                  {btnLabel}
                </Button>
              )}

              {selected === "Text" && (
                <Text
                  size={textSize}
                  weight={textWeight}
                  tone={textTone}
                  align={textAlign}
                  style={{ width: "100%" }}
                >
                  Design tokens keep typography consistent.
                </Text>
              )}

              {selected === "Input" && (
                <Input
                  label={inputLabel}
                  size={inputSize}
                  placeholder="Enter value..."
                  hint="Hint text linked with aria-describedby"
                  error={inputError || undefined}
                  disabled={inputDisabled}
                />
              )}

              {selected === "Select" && (
                <Select
                  label={inputLabel}
                  size={inputSize}
                  hint="Native keyboard navigation and typeahead"
                  error={inputError || undefined}
                  disabled={inputDisabled}
                  options={[
                    { value: "alpha", label: "Alpha" },
                    { value: "beta", label: "Beta" },
                    { value: "gamma", label: "Gamma", disabled: true },
                  ]}
                />
              )}

              {selected === "Card" && (
                <Card
                  variant={cardVariant}
                  padding={cardPadding}
                  highlighted={cardHighlighted}
                  style={{ width: "100%", maxWidth: "22rem" }}
                >
                  <CardHeader>
                    <Text as="h3" size="lg" weight="semibold">
                      Sample Card
                    </Text>
                  </CardHeader>
                  <CardBody>
                    <Text size="sm" tone="secondary">
                      Styled entirely with semantic tokens from @rds/tokens and @rds/theme.
                    </Text>
                  </CardBody>
                </Card>
              )}

              {selected === "Dialog" && (
                <>
                  <Button onClick={() => setDialogOpen(true)}>Open Dialog</Button>
                  <Dialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    title="Dialog Preview"
                    description="Press Escape or click a button to dismiss."
                    closeOnEscape={closeOnEscape}
                  >
                    <Text size="sm">Focus returns to the trigger button on close.</Text>
                    <DialogFooter>
                      <Button variant="secondary" onClick={() => setDialogOpen(false)}>
                        Close
                      </Button>
                    </DialogFooter>
                  </Dialog>
                </>
              )}

              {selected === "Tabs" && (
                <Tabs defaultValue="one" style={{ width: "100%" }}>
                  <TabList aria-label="Sample tabs">
                    <Tab value="one">Overview</Tab>
                    <Tab value="two">Tokens</Tab>
                    <Tab value="three">A11y</Tab>
                  </TabList>
                  <TabPanel value="one">
                    <Text size="sm">Use ArrowLeft/ArrowRight, Home, or End to navigate.</Text>
                  </TabPanel>
                  <TabPanel value="two">
                    <Text size="sm">Active indicator uses --rds-color-action-primary.</Text>
                  </TabPanel>
                  <TabPanel value="three">
                    <Text size="sm">Roving tabIndex keeps focus predictable.</Text>
                  </TabPanel>
                </Tabs>
              )}

              {selected === "Accordion" && (
                <Accordion type={accordionType} defaultValue={["1"]} style={{ width: "100%" }}>
                  <AccordionItem value="1">
                    <AccordionTrigger>First section</AccordionTrigger>
                    <AccordionContent>Expanded content inside a semantic region.</AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="2">
                    <AccordionTrigger>Second section</AccordionTrigger>
                    <AccordionContent>Switch between single and multiple modes.</AccordionContent>
                  </AccordionItem>
                </Accordion>
              )}

              {selected === "Popover" && (
                <Popover>
                  <PopoverTrigger>Open Popover</PopoverTrigger>
                  <PopoverContent>
                    <Text size="sm">Contextual panel dismissed via Escape or outside click.</Text>
                  </PopoverContent>
                </Popover>
              )}

              {selected === "Badge" && <Badge tone={badgeTone}>{badgeLabel}</Badge>}

              {selected === "Divider" &&
                (dividerOrientation === "horizontal" ? (
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                    }}
                  >
                    <Text size="sm">Above divider</Text>
                    <Divider orientation="horizontal" />
                    <Text size="sm">Below divider</Text>
                  </div>
                ) : (
                  <div
                    style={{ height: "3rem", display: "flex", alignItems: "center", gap: "1rem" }}
                  >
                    <Text size="sm">Left</Text>
                    <Divider orientation="vertical" />
                    <Text size="sm">Right</Text>
                  </div>
                ))}

              {selected === "Alert" && (
                <Alert tone={alertTone} title={alertTitle} style={{ width: "100%" }}>
                  Contextual feedback banner driven by semantic status tokens.
                </Alert>
              )}

              {selected === "Spinner" && <Spinner size={spinnerSize} label="Loading preview" />}

              {selected === "Skeleton" && (
                <Skeleton width="12rem" height="2rem" rounded={skeletonRounded} />
              )}

              {selected === "Checkbox" && (
                <Checkbox label="Accept terms" hint={checkHint || undefined} />
              )}

              {selected === "Switch" && (
                <Switch
                  label="Enable feature"
                  checked={switchChecked}
                  onCheckedChange={setSwitchChecked}
                />
              )}
            </div>

            <pre className="pg-code" aria-label="Generated JSX snippet">
              {snippet}
            </pre>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <Text as="h2" size="lg" weight="semibold">
              Controls
            </Text>
          </CardHeader>
          <CardBody className="pg-controls">
            <Select
              label="Component"
              value={selected}
              onChange={(event) => setSelected(event.target.value as ComponentKey)}
              options={componentOptions}
            />

            {selected === "Button" && (
              <>
                <Select
                  label="Variant"
                  value={btnVariant}
                  onChange={(event) => setBtnVariant(event.target.value as ButtonVariant)}
                  options={[
                    { value: "primary", label: "primary" },
                    { value: "secondary", label: "secondary" },
                    { value: "ghost", label: "ghost" },
                    { value: "danger", label: "danger" },
                  ]}
                />
                <Select
                  label="Size"
                  value={btnSize}
                  onChange={(event) => setBtnSize(event.target.value as ButtonSize)}
                  options={[
                    { value: "sm", label: "sm" },
                    { value: "md", label: "md" },
                    { value: "lg", label: "lg" },
                  ]}
                />
                <Input
                  label="Label"
                  value={btnLabel}
                  onChange={(event) => setBtnLabel(event.target.value)}
                />
                <label className="pg-checkbox-row">
                  <input
                    type="checkbox"
                    checked={btnLoading}
                    onChange={(event) => setBtnLoading(event.target.checked)}
                  />
                  loading
                </label>
                <label className="pg-checkbox-row">
                  <input
                    type="checkbox"
                    checked={btnDisabled}
                    onChange={(event) => setBtnDisabled(event.target.checked)}
                  />
                  disabled
                </label>
              </>
            )}

            {selected === "Text" && (
              <>
                <Select
                  label="Size"
                  value={textSize}
                  onChange={(event) => setTextSize(event.target.value as TextSize)}
                  options={["xs", "sm", "base", "lg", "xl", "2xl", "3xl"].map((v) => ({
                    value: v,
                    label: v,
                  }))}
                />
                <Select
                  label="Weight"
                  value={textWeight}
                  onChange={(event) => setTextWeight(event.target.value as TextWeight)}
                  options={["regular", "medium", "semibold", "bold"].map((v) => ({
                    value: v,
                    label: v,
                  }))}
                />
                <Select
                  label="Tone"
                  value={textTone}
                  onChange={(event) => setTextTone(event.target.value as TextTone)}
                  options={[
                    "primary",
                    "secondary",
                    "muted",
                    "success",
                    "warning",
                    "danger",
                    "info",
                  ].map((v) => ({ value: v, label: v }))}
                />
                <Select
                  label="Align"
                  value={textAlign}
                  onChange={(event) => setTextAlign(event.target.value as TextAlign)}
                  options={["start", "center", "end"].map((v) => ({ value: v, label: v }))}
                />
              </>
            )}

            {(selected === "Input" || selected === "Select") && (
              <>
                <Select
                  label="Size"
                  value={inputSize}
                  onChange={(event) => setInputSize(event.target.value as InputSize)}
                  options={[
                    { value: "sm", label: "sm" },
                    { value: "md", label: "md" },
                    { value: "lg", label: "lg" },
                  ]}
                />
                <Input
                  label="Field label"
                  value={inputLabel}
                  onChange={(event) => setInputLabel(event.target.value)}
                />
                <Input
                  label="Error message"
                  placeholder="Optional error..."
                  value={inputError}
                  onChange={(event) => setInputError(event.target.value)}
                />
                <label className="pg-checkbox-row">
                  <input
                    type="checkbox"
                    checked={inputDisabled}
                    onChange={(event) => setInputDisabled(event.target.checked)}
                  />
                  disabled
                </label>
              </>
            )}

            {selected === "Card" && (
              <>
                <Select
                  label="Variant"
                  value={cardVariant}
                  onChange={(event) => setCardVariant(event.target.value as CardVariant)}
                  options={[
                    { value: "default", label: "default" },
                    { value: "subtle", label: "subtle" },
                    { value: "elevated", label: "elevated" },
                  ]}
                />
                <Select
                  label="Padding"
                  value={cardPadding}
                  onChange={(event) => setCardPadding(event.target.value as CardPadding)}
                  options={[
                    { value: "none", label: "none" },
                    { value: "sm", label: "sm" },
                    { value: "md", label: "md" },
                    { value: "lg", label: "lg" },
                  ]}
                />
                <label className="pg-checkbox-row">
                  <input
                    type="checkbox"
                    checked={cardHighlighted}
                    onChange={(event) => setCardHighlighted(event.target.checked)}
                  />
                  highlighted
                </label>
              </>
            )}

            {selected === "Dialog" && (
              <label className="pg-checkbox-row">
                <input
                  type="checkbox"
                  checked={closeOnEscape}
                  onChange={(event) => setCloseOnEscape(event.target.checked)}
                />
                closeOnEscape
              </label>
            )}

            {selected === "Accordion" && (
              <Select
                label="Type"
                value={accordionType}
                onChange={(event) => setAccordionType(event.target.value as "single" | "multiple")}
                options={[
                  { value: "single", label: "single" },
                  { value: "multiple", label: "multiple" },
                ]}
              />
            )}

            {selected === "Badge" && (
              <>
                <Select
                  label="Tone"
                  value={badgeTone}
                  onChange={(event) => setBadgeTone(event.target.value as BadgeTone)}
                  options={["neutral", "info", "success", "warning", "danger"].map((v) => ({
                    value: v,
                    label: v,
                  }))}
                />
                <Input
                  label="Label"
                  value={badgeLabel}
                  onChange={(event) => setBadgeLabel(event.target.value)}
                />
              </>
            )}

            {selected === "Divider" && (
              <Select
                label="Orientation"
                value={dividerOrientation}
                onChange={(event) =>
                  setDividerOrientation(event.target.value as "horizontal" | "vertical")
                }
                options={[
                  { value: "horizontal", label: "horizontal" },
                  { value: "vertical", label: "vertical" },
                ]}
              />
            )}

            {selected === "Alert" && (
              <>
                <Select
                  label="Tone"
                  value={alertTone}
                  onChange={(event) => setAlertTone(event.target.value as AlertTone)}
                  options={["info", "success", "warning", "danger"].map((v) => ({
                    value: v,
                    label: v,
                  }))}
                />
                <Input
                  label="Title"
                  value={alertTitle}
                  onChange={(event) => setAlertTitle(event.target.value)}
                />
              </>
            )}

            {selected === "Spinner" && (
              <Select
                label="Size"
                value={spinnerSize}
                onChange={(event) => setSpinnerSize(event.target.value as SpinnerSize)}
                options={[
                  { value: "sm", label: "sm" },
                  { value: "md", label: "md" },
                  { value: "lg", label: "lg" },
                ]}
              />
            )}

            {selected === "Skeleton" && (
              <label className="pg-checkbox-row">
                <input
                  type="checkbox"
                  checked={skeletonRounded}
                  onChange={(event) => setSkeletonRounded(event.target.checked)}
                />
                rounded
              </label>
            )}

            {selected === "Checkbox" && (
              <Input
                label="Hint"
                value={checkHint}
                onChange={(event) => setCheckHint(event.target.value)}
              />
            )}

            {selected === "Switch" && (
              <label className="pg-checkbox-row">
                <input
                  type="checkbox"
                  checked={switchChecked}
                  onChange={(event) => setSwitchChecked(event.target.checked)}
                />
                checked
              </label>
            )}
          </CardBody>
        </Card>
      </div>
    </main>
  );
}
