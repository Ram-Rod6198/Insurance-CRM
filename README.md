# Insurance CRM - Client-Side Management Platform

A React-based CRM (Customer Relationship Management) application built for insurance agents to manage client records and appointments. Designed as a lightweight, client-side tool that runs entirely in the browser with localStorage persistence and JSON import/export for data portability.

## Demo

[![Insurance CRM Demo](https://img.shields.io/badge/Watch%20Demo-Google%20Drive-blue?style=for-the-badge&logo=googledrive)](https://drive.google.com/file/d/1RkZx0PAbrd51JRuJq2NorPpdmP8DhaHM/view?usp=sharing)

## Features

### Client Management
- **Add clients** - Form-based client creation with validation
- **View & filter** - Searchable, sortable client table with column resizing
- **Select & bulk delete** - Checkbox selection with confirmation modal
- **Import/Export** - JSON-based data import (replace or append) and export (all or selected)
- **Persistent storage** - Client data saved to localStorage automatically

### Appointment Scheduling
- **Add appointments** - Schedule appointments linked to client records
- **View & manage** - Resizable appointment table with filtering
- **Delete** - Remove individual appointments

### UI/UX
- **Responsive layout** - Sidebar navigation with routed views
- **Resizable tables** - Drag column borders to resize (powered by TanStack React Table)
- **Delete confirmation** - Modal dialog prevents accidental data loss
- **Import feedback** - Status messages for successful/failed imports

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Routing | React Router v7 |
| Tables | TanStack React Table v8 |
| Build | Vite 7 |
| Language | JavaScript (JSX) |
| Styling | Custom CSS |
| Persistence | localStorage + JSON import/export |
| Linting | ESLint 9 |

## Architecture

```
src/
  components/          # Presentational UI components
    AddClientForm.jsx      # Client creation form
    ClientTable.jsx        # Main client data table
    ClientRow.jsx          # Individual client row
    ClientTableHeader.jsx  # Sortable/filterable header
    Appointments.jsx       # Appointment display
    ResizableClientTable.jsx       # TanStack-powered resizable table
    ResizableAppointmentsTable.jsx # Resizable appointment table
    DeleteConfirmationModal.jsx    # Bulk delete confirmation
    Navigation.jsx         # Sidebar nav links
  containers/          # Stateful container components
    ClientsContainer.jsx       # Client view orchestration
    AppointmentsContainer.jsx  # Appointment view orchestration
    ModalsContainer.jsx        # Global modal management
  hooks/               # Custom React hooks (business logic)
    useClientManager.js      # Client CRUD, selection, import/export
    useAppointmentManager.js # Appointment CRUD
    useFilterManager.js      # Table filtering logic
    useFormManager.js        # Form state management
    useGlobalModals.js       # Modal state management
    useViewManager.js        # View switching logic
  providers/           # React context providers
    ModalProvider.jsx        # Global modal context
  routes/              # Route definitions
    AppRoutes.jsx            # Client and Appointment routes
  layout/              # Page layout wrapper
    Layout.jsx               # Sidebar + content layout
  data/                # Default seed data
    clients.json             # Sample client records
    appointments.json        # Sample appointments
  styles/              # CSS stylesheets
```

The app follows a **container/presentational pattern** with custom hooks extracting all business logic (client CRUD, filtering, import/export, form state) away from UI components.

## Run Locally

```bash
git clone https://github.com/Ram-Rod6198/Insurance-CRM.git
cd Insurance-CRM/insurance-crm
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## License

MIT
