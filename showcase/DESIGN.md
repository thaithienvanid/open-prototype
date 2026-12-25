---
version: alpha
name: Halden
colors:
  primary: "#14201c"
  light:
    surface: "#f4f6f5"
    surface-raised: "#ffffff"
    surface-sunken: "#e7ecea"
    text: "#14201c"
    text-muted: "#50605a"
    border: "#d2dad6"
    border-strong: "#788780"
    action: "#14201c"
    action-hover: "#2c3d37"
    on-action: "#ffffff"
    accent: "#0a5f78"
    accent-subtle: "#dcedf2"
    lamplight: "#f0efe6"
    lamplight-soft: "#eaedea"
    success: "#1d6a36"
    success-subtle: "#e0f1e4"
    warning: "#8f4300"
    warning-subtle: "#fdebdb"
    danger: "#b3261e"
    danger-subtle: "#fbe6e4"
    focus: "#2457d6"
    scrim: "rgb(20 32 28 / 0.5)"
  dark:
    surface: "#0e1513"
    surface-raised: "#17201d"
    surface-sunken: "#0a100e"
    text: "#e6edea"
    text-muted: "#a4b3ad"
    border: "#2a3631"
    border-strong: "#6e7f78"
    action: "#e6edea"
    action-hover: "#ffffff"
    on-action: "#14201c"
    accent: "#83cbe2"
    accent-subtle: "#12313c"
    lamplight: "#ffcf70"
    lamplight-soft: "#3a2f17"
    success: "#8fd8a5"
    success-subtle: "#15301e"
    warning: "#ffb685"
    warning-subtle: "#3a2213"
    danger: "#ffaca5"
    danger-subtle: "#3f1a18"
    focus: "#9db8ff"
    scrim: "rgb(0 0 0 / 0.64)"
typography:
  display:
    fontFamily: '"Familjen Grotesk", system-ui, sans-serif'
    fontSize: 3.5rem
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: -0.03em
  title:
    fontFamily: '"Familjen Grotesk", system-ui, sans-serif'
    fontSize: 1.75rem
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.015em
  heading:
    fontFamily: '"Familjen Grotesk", system-ui, sans-serif'
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: '"Hanken Grotesk", system-ui, sans-serif'
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  dense:
    fontFamily: '"Hanken Grotesk", system-ui, sans-serif'
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.45
  caption:
    fontFamily: '"Hanken Grotesk", system-ui, sans-serif'
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.4
rounded:
  control: 0.375rem
  surface: 0.75rem
  sheet: 1.25rem
spacing:
  "1": 0.25rem
  "2": 0.5rem
  "3": 0.75rem
  "4": 1rem
  "5": 1.5rem
  "6": 2rem
  "7": 3rem
  "8": 5rem
  target: 2.75rem
  row: 2.25rem
  measure: 62ch
motion:
  state-change:
    duration: 140ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  button:
    rounded: "{rounded.control}"
  button-primary:
    backgroundColor: "{colors.light.action}"
    textColor: "{colors.light.on-action}"
    rounded: "{rounded.control}"
  button-secondary:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.control}"
  button-quiet:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.accent}"
    rounded: "{rounded.control}"
  button-danger:
    backgroundColor: "{colors.light.danger}"
    textColor: "{colors.light.surface-raised}"
    rounded: "{rounded.control}"
  product-card:
    backgroundColor: "{colors.light.surface-raised}"
    rounded: "{rounded.surface}"
  status:
    rounded: "{rounded.control}"
  status-neutral:
    backgroundColor: "{colors.light.surface-sunken}"
    textColor: "{colors.light.text-muted}"
    rounded: "{rounded.control}"
  status-progress:
    backgroundColor: "{colors.light.accent-subtle}"
    textColor: "{colors.light.accent}"
    rounded: "{rounded.control}"
  status-success:
    backgroundColor: "{colors.light.success-subtle}"
    textColor: "{colors.light.success}"
    rounded: "{rounded.control}"
  status-warning:
    backgroundColor: "{colors.light.warning-subtle}"
    textColor: "{colors.light.warning}"
    rounded: "{rounded.control}"
  status-danger:
    backgroundColor: "{colors.light.danger-subtle}"
    textColor: "{colors.light.danger}"
    rounded: "{rounded.control}"
  notice:
    rounded: "{rounded.surface}"
  notice-info:
    backgroundColor: "{colors.light.accent-subtle}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.surface}"
  notice-success:
    backgroundColor: "{colors.light.success-subtle}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.surface}"
  notice-warning:
    backgroundColor: "{colors.light.warning-subtle}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.surface}"
  notice-danger:
    backgroundColor: "{colors.light.danger-subtle}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.surface}"
  data-table:
    typography: "{typography.dense}"
  summary:
    backgroundColor: "{colors.light.surface-sunken}"
  site-header:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.text}"
  site-header-checkout:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.text}"
  site-footer:
    backgroundColor: "{colors.light.surface-sunken}"
    textColor: "{colors.light.text-muted}"
---

## Overview

Halden makes lamps that can be repaired. Two products stand on this one system. The storefront sells lamps and their
spare parts to people at home, mostly on a phone in the evening. The console is where the shop's staff ship orders, keep
stock, answer customers, and prove to an auditor who did what; it is open all day on a wide screen.

Halden is invented, and so is every person, price, and order in these files.

## Colors

The surfaces are a cool, faintly green grey, so a lamp's own colour is the warmest thing on the page. Ink (`action`)
fills the one main action of a view. Petrol (`accent`) marks links, the current place, and a selection.

Lamplight (`lamplight`, `lamplight-soft`) is light itself: the glow behind a lamp, and nothing else. It is never a
warning, a badge, or a button. By day the lamps are off, so in the light theme it is barely there; in the dark theme
the lamps are on.

`success`, `warning`, and `danger` say how something stands, always with a word or an icon, never in colour alone.

## Typography

Familjen Grotesk sets headings, prices, and the console's large figures. Hanken Grotesk sets everything a person reads
or types. Figures in a table or a sum are tabular. The storefront's text is `body`; the console's tables are `dense`, and
its form fields are `body` on a phone.

## Layout

A phone comes first: one column at 320 px, and nothing scrolls sideways but a data table inside its own labelled region.
The storefront is loose (`spacing.6` to `spacing.8` between parts); the console is tight (`spacing.2` to `spacing.4`).
A target is `spacing.target`, 44 px, in the storefront and on any phone. A row action in the console's wide tables may
be `spacing.row`, 36 px.

## Elevation & Depth

Surfaces are flat and stand apart by a border or by their fill. Only a dialog, a sheet, and a menu float: each has a
border, and a dialog and a sheet dim the page behind with `scrim`.

## Shapes

Controls are nearly square, `rounded.control`. A product's picture and a panel are `rounded.surface`. No pill shapes.

## Motion & Micro-interaction

A colour or a border changes over `motion.state-change`. Nothing else moves, and with reduced motion nothing does.

## Voice & Content Strategy

Plain, exact, and calm. Say what happened, then what to do. A button says what it does: "Pay £248", "Refund £89", never
"Submit" or "OK". Money always shows its currency. A date is "14 Oct 2026". Say "order", "return", "spare part"; never
"journey", "solution", or "oops". No exclamation marks.

## Components

- **button**: `primary` (ink, one in a view), `secondary` (a border), `quiet` (text), `danger` (only to confirm harm).
- **product-card**: a lamp's picture on its glow, its name, its price, and its stock when that is not simply "in stock".
- **status**: `neutral`, `progress`, `success`, `warning`, `danger`: a short word with an icon.
- **notice**: `info`, `success`, `warning`, `danger`: what happened, and the one next step.
- **data-table**: rows a person compares: a caption, sticky headers, figures aligned right. On a phone, a list of rows.
- **summary**: the sums of a cart or an order, each line with its label.

## Do's and Don'ts

- Do draw every state a person can meet: empty, loading, failed, not allowed, changed under you.
- Do name who did a thing, and when, wherever the console shows a change to money, stock, or a person's data.
- Don't use lamplight for anything but light.
- Don't press a person: no countdown, no "only 2 left" unless it is true and useful, no box ticked for them.
- Don't show a customer's personal data to a role that does not need it.
