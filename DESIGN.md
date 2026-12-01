---
name: Limitcast
description: A dark terminal-inspired site for a local usage forecasting CLI.
colors:
  primary: "#adf26b"
  primary-ink: "#15200d"
  primary-hover: "#c3fa92"
  risk-tint: "#172515"
  warning: "#f2c380"
  canvas: "#101214"
  panel: "#181c21"
  terminal: "#0b0e10"
  text: "#edf1f4"
  muted: "#a8b2bc"
  border: "#30363d"
typography:
  display:
    fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    fontSize: "clamp(2.05rem, 4.2vw, 3.72rem)"
    fontWeight: 700
    lineHeight: 1.13
    letterSpacing: "-0.04em"
  headline:
    fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    fontSize: "clamp(1.55rem, 3vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.04em"
  title:
    fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  inset: "5px"
  panel: "8px"
spacing:
  compact: "0.5rem"
  standard: "1rem"
  gutter: "clamp(1rem, 4vw, 4rem)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.inset}"
    padding: "0.55rem 0.9rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    rounded: "{rounded.inset}"
    padding: "0.55rem 0.9rem"
  reference-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: "1.2rem"
  navigation:
    textColor: "{colors.muted}"
  code-block:
    backgroundColor: "{colors.terminal}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: "{spacing.standard}"
  forecast-panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
  forecast-summary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.inset}"
    padding: "0.7rem 0.8rem"
---

# Design System: Limitcast

## Overview

**Creative North Star: "Terminal forecast"**

The site takes its visual language from a terminal forecast. Copy and commands sit beside structured output, with headings and numerical data in monospace and reading text in Geist.

**Key Characteristics:**

- Graphite surfaces and a lime accent for actions, links, and significant results.
- Command/output pairs with visible labels for examples.
- Compact panels and generous space between sections.

## Colors

### Primary

Lime connects primary actions, links, focus outlines, and important output. Dark green ink keeps text readable on lime fills. A subdued green tint marks the at-risk forecast row.

### Secondary

Amber indicates warnings within terminal examples.

### Neutral

Graphite is the page canvas. Slate panels group related material, and near-black insets contain command output. Use pale text for content, cool gray for contextual labels, and slate rules to define panel edges.

**The Status and Action Rule.** Use lime to flag key output and primary actions. Make status legible in words as well as color.

## Typography

The self-hosted JetBrains Mono drives display headings, feature titles, commands, and labels. The display runs from 2.05 to 3.72rem, section headings from 1.55 to 2.4rem, and feature titles use 1.2rem. Geist handles prose at 1rem with 1.65 line height.

**The Aligned Numerals Rule.** Use tabular numerals in forecast tables so usage and times line up.

## Layout

The page caps its main wrapper at 78rem and uses fluid gutters. The hero stacks at 920px. At 570px the header puts its navigation on a second row, and feature examples and reference cards stack. Long reference tables and fixed-width output can scroll within their own containers. Secondary pages share the site header and footer. Articles and the author page use a narrower reading column. The guide and blog index use wider columns for command samples and dated entries.

## Elevation & Depth

**The Inset Output Rule.** Put command output on a near-black surface inside the slate panel. Thin rules define edges. A diffuse shadow gives the hero forecast its additional depth.

## Shapes

Panels, standalone code blocks, and media frames use 8px corners. Buttons, compact output insets, and the forecast summary use 5px corners. Hairline borders define panels and separate terminal headers from output.

## Components

### Buttons and navigation

Primary buttons use solid lime, and secondary buttons use slate with a border. Both have a 2.75rem minimum height. Hover brightens the primary fill or secondary border. Keyboard focus uses a 2px lime outline with a 4px offset. Navigation links start muted and turn lime on hover.

### Terminal output and reference

Use command labels above output, semantic tables for columnar forecasts, and a lime summary strip for the first expected runout. Use bordered cards for compact evidence and native disclosure rows for detailed reference and FAQ entries.

## Do's and Don'ts

### Do

- **Do** label example output and keep command names selectable.
- **Do** preserve keyboard focus and keep horizontal scrolling inside wide output.

### Don't

- **Don't** make a usage meter the only indication of the measured value.
