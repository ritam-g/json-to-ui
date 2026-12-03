
# JSON to UI

Paste a JSON response and instantly see it as a clean, readable interface.

JSON to UI is a frontend-only renderer for server-driven UI responses, such as those from an AI shrimp-pond assistant. It helps teams demonstrate results to non-technical audiences without building a custom screen for every response.

## Features

- **Live rendering:** the interface updates as you paste
- **Mobile chat-style preview:** shows responses the way end users would read them
- **Component registry:** each JSON `type` maps to one React component
- **Safe fallback:** unknown types appear as a key-value view instead of breaking the page
- **Tolerant input:** handles code fences, `//` comments, trailing commas, surrounding text and multiple JSON objects
- **No backend:** pasted data is processed in the browser

## Tech Stack

- React
- Vite
- Tailwind CSS
- Vercel (hosting)

## Getting Started

### Prerequisites

- A current LTS release of [Node.js](https://nodejs.org/)
- npm

### Installation

```bash
git clone https://github.com/ritam-g/json-to-ui.git
cd json-to-ui
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

## Usage

1. Paste a JSON response into the input box.
2. View the rendered interface in the preview panel.
3. For multiple responses, switch between them using tabs.

### Example Input

```json
{
  "message": "Pond 1 needs attention",
  "ui": [
    {
      "type": "section",
      "title": "Expert Review",
      "components": [
        {
          "type": "card",
          "title": "Pond Analysis",
          "layout": "grid",
          "columns": 1,
          "status": "warning",
          "content": [
            { "type": "field", "label": "Classification", "value": "Concerning" }
          ]
        },
        { "type": "alert", "severity": "warning", "message": "Dissolved oxygen is low." },
        { "type": "chips", "items": ["Show water quality trend"] }
      ]
    }
  ],
  "data": {}
}
```

## Target Layout

The preview is a single mobile-width column with a light background, dark text, a rounded sans-serif font and generous spacing.

```text
Lower high pH by adding acid, increasing water
exchange, using CO₂, and monitoring alkalinity.     <- message

Summary                                             <- section title
  Summary                                           <- text title
  Your latest pH readings are 8.34 in P-3 ...       <- text content

Expert Review                                       <- section title
 ┃ Pond Analysis                                    <- card title (amber edge: warning)
 ┃ Classification: Concerning                       <- field (label: value)
 ┃ Key Insights, Patterns & Trends                  <- text title
 ┃ ...
```

| Element            | Style                                                                   |
| ------------------ | ----------------------------------------------------------------------- |
| `message`        | Plain paragraph at the top                                              |
| Section title      | Largest heading                                                         |
| Text or card title | Smaller heading                                                         |
| Text content       | Readable paragraph with relaxed line spacing                            |
| Card               | White, rounded corners, soft shadow, coloured left edge from `status` |
| Field              | `Label: Value` on one line, wrapping when long                        |

### Dynamic Rendering

The layout is generated entirely from the JSON. No titles, labels, values or section order are hard-coded. Components render in the order received, at any depth, and missing keys are skipped.

## Response Format

```json
{
  "message": "Pond 1 needs attention",
  "ui": [],
  "data": {}
}
```

| Key         | Type              | Displayed as                                                               |
| ----------- | ----------------- | -------------------------------------------------------------------------- |
| `message` | String            | Plain paragraph at the top of the screen                                   |
| `ui`      | Array of sections | Main content, in the order received                                        |
| `data`    | Object            | Formatted key-value pairs in a collapsible "Data" panel; hidden when empty |

Any other top-level key, such as `row_count_verified`, is shown with its value under "Additional Details".

## Component Formatting

| Component   | Example values                                                 | Displayed as                                          |
| ----------- | -------------------------------------------------------------- | ----------------------------------------------------- |
| `section` | `"title": "Expert Review"`                                   | Section heading followed by its components            |
| `card`    | `"title": "Pond Analysis"`, `"status": "warning"`          | Titled card with an amber edge (`success` is green) |
| `field`   | `"label": "Classification"`, `"value": "Concerning"`       | Classification: Concerning, on one line               |
| `text`    | `"title": "Summary"`, `"content": "Oxygen is low."`        | Heading with a paragraph                              |
| `list`    | `"items": ["Run aerators", "Reduce feed"]`                   | Bullet list                                           |
| `alert`   | `"severity": "warning"`, `"message": "Oxygen is low."`     | Amber callout showing the message                     |
| `table`   | `"headers": ["Index", "Value"]`, `"rows": [["pH", "7.8"]]` | Table with column headings                            |
| `chips`   | `"items": ["Show trend"]`                                    | Tappable follow-up buttons                            |

The top-level `message` is the opening paragraph. The `message` inside an `alert` is the text of that callout. Both are always displayed.

## Key-Value Formatting

Every key is shown with its value in a readable form. This applies to any JSON, including keys the app has never seen. Raw braces, quotes and code-style key names are not displayed.

| JSON                                             | Displayed as                                          |
| ------------------------------------------------ | ----------------------------------------------------- |
| `"pond_name": "Pond 1"`                        | **Pond Name:** Pond 1                           |
| `"dissolvedOxygen": 3.8`                       | **Dissolved Oxygen:** 3.8                       |
| `"is_active": true`                            | **Is Active:** Yes                              |
| `"remarks": null`                              | **Remarks:** Not available                      |
| `"issues": ["Low oxygen", "High ammonia"]`     | **Issues:** a bullet list                       |
| `"feed": { "type": "Pellet", "quantity": 25 }` | **Feed:** a nested group with Type and Quantity |
| `"readings": [{ "day": 1, "ph": 7.8 }]`        | **Readings:** a table with Day and Ph columns   |

### Formatting Rules

- Key names in `snake_case` or `camelCase` become Title Case labels
- Values are shown as received, with no invented units or rounding
- Nested objects and arrays are formatted at every level
- Empty values are marked "Not available"

For a `field` component, its `label` and `value` are shown directly as one pair, for example **Classification:** Concerning.

## Adding a New Component

1. Create a React component in `src/components/`.
2. Register it against its `type` name in the component registry.

## Deployment

1. Push the project to GitHub.
2. In [Vercel](https://vercel.com/), create a new project and import `ritam-g/json-to-ui`.
3. Confirm the **Vite** preset (build command `npm run build`, output directory `dist`).
4. Click **Deploy**.

## Contributing

Issues and pull requests are welcome. Create a feature branch, commit your changes and open a pull request.
