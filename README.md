# Angular Aria Autocomplete Demo

A demonstration of building accessible, fully styled autocomplete components using **Angular Aria**, **Tailwind CSS 4**, and **DaisyUI 5**.

This project showcases how to leverage Angular's unstyled accessibility primitives (`@angular/aria`) to build a robust `Combobox` component with a modern, dark-themed UI.

## Features

*   **Accessible Primitives**: Built on top of `@angular/aria` for WAI-ARIA compliance.
*   **Modern Styling**: Uses **Tailwind CSS 4** and **DaisyUI 5** (Dark Theme).
*   **Native Integration**: Configured with `@tailwindcss/postcss` for a seamless Angular CLI build process (no custom scripts).
*   **Interaction Handlers**:
    *   **Click to Open**: Clicking the input toggles the dropdown.
    *   **Type to Filter**: Real-time filtering of options.
    *   **Keyboard Navigation**: Arrow key support with visual highlighting (`data-[active=true]`).
    *   **Close on Blur/Select**: Automatically closes when clicking outside or selecting an option.

## Tech Stack

*   **Angular**: v19+
*   **@angular/aria**: Primitives for Combobox, Listbox, Option.
*   **Tailwind CSS**: v4 (Native PostCSS integration).
*   **DaisyUI**: v5 (Component classes and themes).

## Component Interaction

The detailed flow of how the `Combobox` interacts with the `Input` and `Listbox` components is illustrated below:

```mermaid
sequenceDiagram
    participant User
    participant Input as ngComboboxInput
    participant Combo as ngCombobox
    participant List as ngListbox (Popup)

    Note over User, List: Opening the Menu
    User->>Input: Click or Type
    Input->>Combo: Triggers State Change
    Combo->>List: Sets expanded = true
    List-->>User: Renders Options (via @if)

    Note over User, List: Navigation & Selection
    User->>Input: Press Arrow Down
    Input->>List: Highlights Next Option (data-active=true)
    User->>List: Click Option "Apple"
    List->>Combo: Update Selection Value
    Combo->>Input: Set Input Value to "Apple"
    Combo->>List: Sets expanded = false
    List-->>User: Popup Removed from DOM
```

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run the Application**:
    ```bash
    npm start
    ```
    Navigate to `http://localhost:4200/`.

## Key Implementation Details

*   **Conditionals**: The popup is guarded by `@if (combo.expanded())` to ensure it is removed from the DOM when closed.
*   **Styling**: The `ngOption` uses the `data-[active=true]` selector to style the active item during keyboard navigation.
*   **PostCSS**: The project uses `postcss.config.json` to enable Tailwind 4 processing within the Angular CLI pipeline.
