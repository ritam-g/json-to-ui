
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

## Supported Components

| Type        | Key fields                                                  | Description                   |
| ----------- | ----------------------------------------------------------- | ----------------------------- |
| `section` | `title`, `components`                                   | Titled group of components    |
| `card`    | `title`, `layout`, `columns`, `status`, `content` | Container with status styling |
| `field`   | `label`, `value`                                        | Label and value pair          |
| `text`    | `title`, `content`                                      | Heading and/or paragraph      |
| `list`    | `title`, `style`, `items`                             | Bullet list                   |
| `alert`   | `severity`, `message`                                   | Highlighted notice            |
| `table`   | `headers`, `rows`                                       | Data table                    |
| `chips`   | `items`                                                   | Suggested follow-up actions   |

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
