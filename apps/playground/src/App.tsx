import type { ThemePreference } from "@rds/theme";
import { useTheme } from "@rds/theme/react";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Dialog,
  DialogFooter,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  Text,
} from "@rds/ui";
import type { ButtonSize, ButtonVariant, CardPadding, CardVariant, InputSize } from "@rds/ui";
import { useState } from "react";

type ComponentKey = "Button" | "Input" | "Card" | "Dialog" | "Popover";
const themeOptions: ThemePreference[] = ["light", "dark", "system"];

export function App() {
  const { preference, setPreference } = useTheme();
  const [selected, setSelected] = useState<ComponentKey>("Button");

  // Button props
  const [btnVariant, setBtnVariant] = useState<ButtonVariant>("primary");
  const [btnSize, setBtnSize] = useState<ButtonSize>("md");
  const [btnLabel, setBtnLabel] = useState("Click me");
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);

  // Input props
  const [inputSize, setInputSize] = useState<InputSize>("md");
  const [inputLabel, setInputLabel] = useState("Project name");
  const [inputError, setInputError] = useState("");
  const [inputDisabled, setInputDisabled] = useState(false);

  // Card props
  const [cardVariant, setCardVariant] = useState<CardVariant>("default");
  const [cardPadding, setCardPadding] = useState<CardPadding>("md");
  const [cardHighlighted, setCardHighlighted] = useState(false);

  // Dialog props
  const [dialogOpen, setDialogOpen] = useState(false);
  const [closeOnEscape, setCloseOnEscape] = useState(true);

  const snippet = (() => {
    switch (selected) {
      case "Button":
        return `<Button variant="${btnVariant}" size="${btnSize}"${btnLoading ? " loading" : ""}${btnDisabled ? " disabled" : ""}>${btnLabel}</Button>`;
      case "Input":
        return `<Input label="${inputLabel}" size="${inputSize}"${inputError ? ` error="${inputError}"` : ""}${inputDisabled ? " disabled" : ""} />`;
      case "Card":
        return `<Card variant="${cardVariant}" padding="${cardPadding}"${cardHighlighted ? " highlighted" : ""}>...</Card>`;
      case "Dialog":
        return `<Dialog open={open} onOpenChange={setOpen} title="Preview" closeOnEscape={${String(closeOnEscape)}}>...</Dialog>`;
      case "Popover":
        return `<Popover>\n  <PopoverTrigger>Open Popover</PopoverTrigger>\n  <PopoverContent>...</PopoverContent>\n</Popover>`;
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
            Interactively tune props and verify theme rendering against public package exports.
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

              {selected === "Popover" && (
                <Popover>
                  <PopoverTrigger>Open Popover</PopoverTrigger>
                  <PopoverContent>
                    <Text size="sm">Contextual panel dismissed via Escape or outside click.</Text>
                  </PopoverContent>
                </Popover>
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
              options={[
                { value: "Button", label: "Button" },
                { value: "Input", label: "Input" },
                { value: "Card", label: "Card" },
                { value: "Dialog", label: "Dialog" },
                { value: "Popover", label: "Popover" },
              ]}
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

            {selected === "Input" && (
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
          </CardBody>
        </Card>
      </div>
    </main>
  );
}
