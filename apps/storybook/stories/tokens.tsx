import tailwindCss from "@lanekassen/ds-css/theme/tailwind?raw";
import css from "@lanekassen/ds-css/theme?raw";
import { Card, Table } from "@lanekassen/ds-react";
import { useLayoutEffect, useRef, useState } from "react";

const toUpper = (str: string) => str.replace(/\b./g, (m) => m.toUpperCase());
const toUnique = <T,>(arr: T[]): T[] => [...new Set(arr)];

/** Maps design tokens to their Tailwind theme variable, e.g. --ds-size-4 → spacing-4 */
const TAILWIND = new Map(
  Array.from(
    tailwindCss.matchAll(/--([a-z0-9-]+):\s*var\((--ds-[a-z0-9-]+)\)/g),
    ([, tailwind, token]) => [token, tailwind],
  ),
);

const COLORS = toUnique(
  Array.from(
    css.matchAll(/--ds-color-([^-]+)(-[^-:)]+){3}/g), // Match minium 3 variants to avoid dynamic tokens without color name
    ([, name]) => name,
  ),
);

const GROUPS = [
  [
    "background",
    [
      ["default", ""],
      ["tinted", ""],
    ],
  ],
  [
    "surface",
    [
      ["default", ""],
      ["tinted", ""],
      ["hover", ""],
      ["active", ""],
    ],
  ],
  [
    "border",
    [
      ["subtle", ""],
      ["default", ""],
      ["strong", ""],
    ],
  ],
  [
    "text",
    [
      ["subtle", ""],
      ["default", ""],
    ],
  ],
  [
    "base",
    [
      ["default", ""],
      ["hover", ""],
      ["active", ""],
      ["contrast-subtle", ""],
      ["contrast-default", ""],
    ],
  ],
] as const;

const getTailwindPrefix = (group: string, variant: string) => {
  if (group === "text" || variant.startsWith("contrast")) return "text";
  if (group === "border") return "border";
  return "bg";
};

const ColorCell = ({
  color,
  group,
  variant,
}: {
  color: string;
  group: string;
  variant: string;
}) => {
  const token = `--ds-color-${color}-${group}-${variant}`;
  const tailwind = TAILWIND.get(token)?.replace(
    /^color-/,
    `${getTailwindPrefix(group, variant)}-`,
  );
  const tooltip = [`CSS: var(${token})`, tailwind && `Tailwind: ${tailwind}`]
    .filter(Boolean)
    .join("\n");

  return (
    <Card
      asChild
      data-tooltip={tooltip}
      style={{ background: `var(${token})` }}
      data-size="sm"
    >
      <button type="button" />
    </Card>
  );
};

export const Colors = () => (
  <>
    <style>{`
      .tokens { font-size: 0.875rem; overflow-x: auto }
      .ds-tooltip { white-space: pre-line }
      .tokens :is(th, td):has(+ [data-i="0"]) { padding-right: var(--ds-size-2) }
      .tokens :is(th, td)[data-i="0"] { padding-left: var(--ds-size-2); border-left: 1px solid var(--ds-color-border-subtle) }
      .tokens thead small { font-weight: normal; display: block }
      .tokens thead tr:first-child { text-align: center }
      .tokens thead th { vertical-align: top; padding-inline: var(--ds-size-1) }
      .tokens thead tr:last-child th:not(:first-child) { width: 6% } /* Equal swatch widths, but allow growing to fit header text */
      .tokens tbody th { vertical-align: middle }
      .tokens tbody td { padding-inline: 1px }
      .tokens button { width: 100%; border-radius: var(--ds-border-radius-sm) }
      .tokens button::before { display: none }
    `}</style>
    <figure className="tokens">
      <Table data-color="neutral">
        <thead>
          <tr>
            <th aria-label="Farger" />
            {GROUPS.map(([name, variants]) => (
              <th colSpan={variants.length} key={name}>
                {toUpper(name)}
              </th>
            ))}
          </tr>
          <tr>
            <th />
            {GROUPS.flatMap(([name, variants]) =>
              variants.map(([variant, desc], i) => (
                <th key={`${name}-${variant}`} data-i={i}>
                  {toUpper(variant)}
                  {!!desc && <small>{desc}</small>}
                </th>
              )),
            )}
          </tr>
        </thead>
        <tbody>
          {COLORS.map((color) => (
            <tr key={color}>
              <th>{toUpper(color)}</th>
              {GROUPS.map(([name, variants]) =>
                variants.map(([variant], i) => (
                  <td key={`${name}-${variant}`} data-i={i}>
                    <ColorCell color={color} group={name} variant={variant} />
                  </td>
                )),
              )}
            </tr>
          ))}
        </tbody>
      </Table>
    </figure>
  </>
);

const SIZES = toUnique(
  Array.from(css.matchAll(/--ds-size-(\d+):/g), ([, step]) => Number(step)),
).sort((a, b) => a - b);

// base and scale are inputs for calculating the other radii, and default is an alias of md
const RADII = toUnique(
  Array.from(css.matchAll(/--ds-border-radius-([a-z]+):/g), ([, name]) => name),
).filter((name) => !["base", "scale", "default"].includes(name));

/** Resolves a token to its computed px value by reading a CSS property from the element that uses it */
const useComputedValue = <T extends HTMLElement>(
  property: "width" | "borderTopLeftRadius",
) => {
  const ref = useRef<T>(null);
  const [value, setValue] = useState("");

  useLayoutEffect(() => {
    if (ref.current) setValue(getComputedStyle(ref.current)[property]);
  }, [property]);

  return [ref, value] as const;
};

const Code = ({ children }: { children: React.ReactNode }) => (
  <code style={{ whiteSpace: "nowrap" }}>{children}</code>
);

const CssVariable = ({ token }: { token: string }) => <Code>var({token})</Code>;

const SizeRow = ({ step }: { step: number }) => {
  const token = `--ds-size-${step}`;
  const [ref, value] = useComputedValue<HTMLDivElement>("width");
  const tailwind = TAILWIND.get(token)?.replace(/^spacing-/, "");

  return (
    <tr>
      <td>
        <CssVariable token={token} />
      </td>
      <td>{tailwind ? <Code>*-{tailwind}</Code> : "–"}</td>
      <td>{value}</td>
      <td>
        <div
          ref={ref}
          className="tokens-size-bar"
          style={{ width: `var(${token})` }}
        />
      </td>
    </tr>
  );
};

export const Sizes = () => (
  <>
    <style>{`
      .tokens-size-bar {
        height: var(--ds-size-4);
        background: var(--ds-color-accent-base-default);
        border-radius: var(--ds-border-radius-sm);
      }
    `}</style>
    <Table data-color="neutral">
      <thead>
        <tr>
          <th>CSS</th>
          <th>Tailwind</th>
          <th>Verdi</th>
          <th style={{ width: "50%" }}>Visualisering</th>
        </tr>
      </thead>
      <tbody>
        {SIZES.map((step) => (
          <SizeRow key={step} step={step} />
        ))}
      </tbody>
    </Table>
  </>
);

const RadiusRow = ({ name }: { name: string }) => {
  const token = `--ds-border-radius-${name}`;
  const [ref, value] = useComputedValue<HTMLDivElement>("borderTopLeftRadius");
  // Tailwind's built-in rounded-full gives the same result as the full token
  const tailwind =
    name === "full"
      ? "rounded-full"
      : TAILWIND.get(token)?.replace(/^radius-/, "rounded-");

  return (
    <tr>
      <td>
        <CssVariable token={token} />
      </td>
      <td>{tailwind ? <Code>{tailwind}</Code> : "–"}</td>
      <td>{value}</td>
      <td>
        <div
          ref={ref}
          className="tokens-radius-box"
          style={{ borderRadius: `var(${token})` }}
        />
      </td>
    </tr>
  );
};

export const BorderRadii = () => (
  <>
    <style>{`
      .tokens-radius-box {
        width: var(--ds-size-26);
        height: var(--ds-size-18);
        background: var(--ds-color-accent-base-default);
      }
    `}</style>
    <Table data-color="neutral">
      <thead>
        <tr>
          <th>CSS</th>
          <th>Tailwind</th>
          <th>Verdi</th>
          <th style={{ width: "50%" }}>Visualisering</th>
        </tr>
      </thead>
      <tbody>
        {RADII.map((name) => (
          <RadiusRow key={name} name={name} />
        ))}
      </tbody>
    </Table>
  </>
);
