# Moringa Export Operations Dashboard

A React-based dashboard for tracking moringa export operations across India and Indonesia.

## Project Structure

```
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── ShipmentCard.jsx
│   │   ├── TaskCard.jsx
│   │   └── WorkflowSummaryBar.jsx
│   └── utils/
│       └── constants.js
└── README.md
```

## Features

- Kanban-style logistics tracking dashboard
- Role-based views (Admin and Staff)
- Shipment tracking across 5 stages:
  - Loading in India
  - Ocean Transit
  - Customs in Jakarta
  - Distribution to Islands
  - Delivered
- Task management system
- Team assignment capabilities
- Responsive design with Tailwind CSS

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Lucide React Icons

## Components

- `App.jsx` - Main application component
- `ShipmentCard.jsx` - Displays individual shipment information
- `TaskCard.jsx` - Displays individual task information
- `WorkflowSummaryBar.jsx` - Shows a summary of all shipments by stage

## Utilities

- `constants.js` - Contains all constants, initial data, and configuration
