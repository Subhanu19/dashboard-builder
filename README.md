# Custom Dashboard Builder

A modern, interactive dashboard application that allows users to create, configure, and manage custom data visualizations using drag-and-drop widgets. Built with React and Node.js, featuring 7 different widget types for comprehensive data analysis and visualization.

---

## 📊 Features

### Dashboard Widgets

The application includes **7 powerful widget types** for data visualization:

1. **KPI Value Card** - Display key performance indicators with aggregated metrics
   - Configurable metrics (Sum, Average, Count)
   - Format options: Currency, Number, Percentage
   - Customizable decimal precision

2. **Bar Chart** - Compare categorical data across multiple dimensions
   - Configurable X and Y axes
   - Aggregation of multiple records
   - Interactive tooltips

3. **Line Chart** - Visualize trends over time
   - Time-series data support
   - Smooth curve rendering
   - Trend line visualization

4. **Pie Chart** - Display categorical distribution
   - Interactive legend
   - Percentage breakdown
   - Clean visual representation

5. **Area Chart** - Show cumulative trends with area under curve
   - Gradient fill areas
   - Multiple metrics support
   - Smooth transitions

6. **Scatter Plot** - Analyze correlations between two variables
   - Identify patterns and outliers
   - Customizable axes mapping
   - Dense data point visualization

7. **Data Table** - Browse and filter detailed records
   - 13 configurable columns
   - Pagination (5, 10, or 15 rows per page)
   - Advanced filtering with field/condition/value selectors
   - Sorting capabilities

### Core Capabilities

- **Drag-and-Drop Layout** - Intuitive drag-and-drop interface using react-grid-layout
- **Responsive Grid** - Adapts to desktop (12 cols), tablet (8 cols), and mobile (4 cols)
- **Layout Persistence** - Dashboard configurations automatically saved to browser storage
- **Widget Configuration** - Customize each widget's data source, display format, and appearance
- **Date Filtering** - Filter data across 5 pre-defined date ranges:
  - All time
  - Today
  - Last 7 Days
  - Last 30 Days
  - Last 90 Days
- **Advanced Table Filtering** - Filter table data by any field with conditions (equals, contains, not equals)
- **Undo/Redo** - Full undo/redo support for dashboard modifications
- **Order Management** - Create, edit, and delete orders with validation
- **Dark Theme** - Professional dark UI with gradient accents

---

## 🛠️ Tech Stack

### Frontend

- **React 19.2.4** - UI framework with hooks (useState, useEffect, useMemo, useRef)
- **react-grid-layout 2.2.2** - Drag-and-drop grid layout system
- **react-resizable 3.1.3** - Resizable components for widgets
- **Recharts 3.8.0** - Data visualization library for charts
- **Tailwind CSS** - Utility-first CSS framework
- **Axios 1.13.6** - HTTP client for API requests

### Backend

- **Node.js** - Runtime environment
- **Express 5.2.1** - Web framework
- **MongoDB + Mongoose 9.3.1** - Data persistence
- **Helmet 8.1.0** - Security headers
- **CORS 2.8.6** - Cross-origin resource sharing
- **express-validator 7.3.1** - Request validation
- **morgan 1.10.1** - HTTP request logger
- **rate-limit** - API rate limiting

---

## 📁 Project Structure

```
dashboard/
├── backend/
│   ├── package.json
│   ├── server.js           # Express server configuration
│   ├── seed.js             # Database seeding script
│   ├── middleware/
│   │   └── validation.js   # Request validation middleware
│   ├── models/
│   │   ├── Dashboard.js    # Dashboard schema
│   │   └── Order.js        # Order schema
│   └── routes/
│       ├── dashboard.js    # Dashboard endpoints
│       └── orders.js       # Order CRUD endpoints
│
├── frontend/
│   ├── package.json
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   └── src/
│       ├── App.js          # Main dashboard application
│       ├── App.css         # Global styles
│       ├── index.js        # React entry point
│       └── [other config files]
│
├── README.md               # This file
├── REQUIREMENTS_VERIFICATION.md  # Feature compliance checklist
└── DESIGN_SYSTEM.md        # Design tokens and theming
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18+** and npm (or yarn)
- **MongoDB** running locally or accessible via connection string
- Windows, macOS, or Linux

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd dashboard
   ```

2. **Install backend dependencies**

   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**

   ```bash
   cd ../frontend
   npm install
   npm install react-resizable react-grid-layout recharts
   ```

4. **Configure environment variables** (optional)
   - Backend: Create `.env` in `backend/` directory
   - MongoDB connection string defaults to local instance

### Running the Application

#### Option 1: Run Both Services Separately

**Terminal 1 - Backend:**

```bash
cd backend
npm start
```

Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm start
```

Frontend runs on `http://localhost:3000`

#### Option 2: Seed Database with Demo Data

```bash
cd backend
node seed.js
```

This generates 12 sample orders with realistic customer and product data.

#### Option 3: Production Build

```bash
cd frontend
npm run build
```

Creates optimized production build in `frontend/build/` directory.

---

## 📡 API Endpoints

### Base URL

```
http://localhost:5000/api
```

### Orders Endpoints

| Method | Endpoint      | Description      |
| ------ | ------------- | ---------------- |
| GET    | `/orders`     | Get all orders   |
| GET    | `/orders/:id` | Get order by ID  |
| POST   | `/orders`     | Create new order |
| PUT    | `/orders/:id` | Update order     |
| DELETE | `/orders/:id` | Delete order     |

### Dashboard Endpoints

| Method | Endpoint         | Description                 |
| ------ | ---------------- | --------------------------- |
| GET    | `/dashboard`     | Get dashboard configuration |
| POST   | `/dashboard`     | Save dashboard layout       |
| PUT    | `/dashboard/:id` | Update dashboard            |

### Request/Response Format

**Create Order (POST /orders)**

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1-555-0100",
  "street": "123 Main St",
  "city": "New York",
  "state": "NY",
  "postalCode": "10001",
  "country": "United States",
  "product": "Fiber Internet 300 Mbps",
  "qty": 2,
  "unitPrice": 49.99,
  "status": "Pending",
  "createdBy": "Mr. Michael Harris"
}
```

**Order Response**

```json
{
  "id": "abc123",
  "customerId": "C0001",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1-555-0100",
  "street": "123 Main St",
  "city": "New York",
  "state": "NY",
  "postalCode": "10001",
  "country": "United States",
  "product": "Fiber Internet 300 Mbps",
  "qty": 2,
  "unitPrice": 49.99,
  "totalAmount": 99.98,
  "status": "Pending",
  "createdBy": "Mr. Michael Harris",
  "orderDate": "2026-03-20",
  "createdAt": "2026-03-20T10:30:00Z"
}
```

---

## 💡 Usage Guide

### Creating a Dashboard

1. **Access the Dashboard**
   - Navigate to `http://localhost:3000`
   - Default view shows empty dashboard with "Configure Dashboard" button

2. **Add Widgets**
   - Click "Configure Dashboard"
   - Select widget type from library (KPI, Bar Chart, Line Chart, etc.)
   - Widget appears on grid with configuration panel

3. **Configure Widget**
   - **Data Source**: Select which metric/field to display
   - **Aggregation**: Choose Sum, Average, or Count
   - **Format**: Select Currency, Number, or Percentage for KPIs
   - **Axes**: For charts, configure X and Y axes
   - **Table Columns**: For tables, select visible columns

4. **Customize Layout**
   - Drag widgets to reposition
   - Resize widgets by dragging corners
   - Remove widgets with trash icon
   - Layout auto-saves to browser storage

### Date Filtering

- **Top filter bar** includes date range selector
- Available options:
  - All time (shows all historical data)
  - Today (current date only)
  - Last 7 Days (past week)
  - Last 30 Days (past month)
  - Last 90 Days (past quarter)
- All widgets automatically update when date range changes

### Advanced Table Filtering

1. Open Table widget settings
2. Enable "Apply filter" checkbox
3. Configure:
   - **Filter Field**: Select which column to filter
   - **Filter Condition**: Choose filter type
     - `equals` - Exact match
     - `contains` - Partial match
     - `notEquals` - Exclude matching rows
   - **Filter Value**: Enter filter criteria
4. Table updates to show only matching rows

### Undo/Redo

- **Undo** (Ctrl+Z): Revert last action
- **Redo** (Ctrl+Shift+Z): Restore undone action
- Works for: Widget additions, removals, repositioning, configuration changes

---

## 📊 Demo Data

### Sample Dataset

The application includes a demo dataset of **12 sample orders** with realistic data:

- **Products**: 5 types of telecommunications services
  - Fiber Internet 300 Mbps ($49.99)
  - 5G Unlimited Mobile Plan ($39.99)
  - Fiber Internet 1 Gbps ($89.99)
  - Business Internet 500 Mbps ($149.99)
  - VoIP Corporate Package ($199.99)

- **Customers**: 5 countries with realistic addresses
  - United States, Canada, Australia, Singapore, Hong Kong

- **Status**: 3 order states
  - Pending, In Progress, Completed

- **Order Creators**: 4 team members
  - Mr. Michael Harris, Mr. Ryan Cooper, Ms. Olivia Carter, Mr. Lucas Martin

#### Generating Demo Data

**Automatic (on app start):**

```javascript
// Generates 12 orders on application load
const orders = Array.from({ length: 12 }, (_, i) => mkOrder(i));
```

**Manual (via seed script):**

```bash
cd backend
node seed.js
```

#### Data Fields per Order

| Field       | Type   | Example                   |
| ----------- | ------ | ------------------------- |
| id          | string | "abc12xy"                 |
| customerId  | string | "C0001"                   |
| firstName   | string | "Alice"                   |
| lastName    | string | "Smith"                   |
| email       | string | "user1@example.com"       |
| phone       | string | "+1-555-1001"             |
| street      | string | "100 Main St"             |
| city        | string | "New York"                |
| state       | string | "NY"                      |
| postalCode  | string | "10001"                   |
| country     | string | "United States"           |
| product     | string | "Fiber Internet 300 Mbps" |
| qty         | number | 2                         |
| unitPrice   | number | 49.99                     |
| totalAmount | number | 99.98                     |
| status      | string | "Pending"                 |
| createdBy   | string | "Mr. Michael Harris"      |
| orderDate   | string | "2026-03-20"              |
| createdAt   | string | "2026-03-20T10:30:00Z"    |

---

## 🎨 Design System

### Color Palette

| Color      | Hex     | Usage                     |
| ---------- | ------- | ------------------------- |
| Background | #060a14 | Page background           |
| Surface    | #0c1220 | Cards, panels             |
| Card       | #101828 | Widget backgrounds        |
| Text       | #f1f5f9 | Primary text              |
| Muted      | #64748b | Secondary text            |
| Violet     | #7c3aed | Primary accent, KPI       |
| Cyan       | #06b6d4 | Line chart, progress      |
| Rose       | #f43f5e | Pie chart, alerts         |
| Amber      | #f59e0b | Pending status, warning   |
| Emerald    | #10b981 | Completed status, success |

### Responsive Breakpoints

| Breakpoint | Columns | Use Case              |
| ---------- | ------- | --------------------- |
| Desktop    | 12      | Full-size monitors    |
| Tablet     | 8       | iPad, medium screens  |
| Mobile     | 4       | Phones, small screens |

### Typography

- **Font**: System font defaults (sans-serif)
- **Dark theme**: Light text (#f1f5f9) on dark background
- **Hierarchy**: Using size and opacity

---

## 📋 Requirements Compliance

This dashboard meets **100% of Challenge II specifications**:

✅ Display orders from backend API  
✅ Create, edit, delete orders  
✅ Implement 7 widget types  
✅ Drag-and-drop widget layout  
✅ Widget configuration panel  
✅ Responsive design (12/8/4 columns)  
✅ Date range filtering  
✅ Advanced table filtering  
✅ Layout persistence  
✅ Undo/Redo functionality  
✅ Form validation  
✅ Error handling

See [REQUIREMENTS_VERIFICATION.md](REQUIREMENTS_VERIFICATION.md) for detailed checklist.

---

## 🔒 Security Features

- **Helmet.js**: Security headers on all responses
- **CORS**: Configured for local development
- **Rate Limiting**: Prevents abuse of API endpoints
- **Request Validation**: All inputs validated before processing
- **MongoDB Injection Prevention**: Via Mongoose ODM

---

## 📝 Environment Variables

### Backend (.env)

```env
# Port configuration
PORT=5000

# MongoDB connection
MONGODB_URI=mongodb://localhost:27017/dashboard

# Environment
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000
```

---

## 🐛 Troubleshooting

### Frontend won't start

- Ensure backend is running on port 5000
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be 18+)

### MongoDB connection failed

- Verify MongoDB is running: `mongo --version`
- Check connection string in `.env`
- Default: `mongodb://localhost:27017/dashboard`

### Widget data not displaying

- Verify orders exist: Check `/api/orders` endpoint
- Check browser console for errors: Press F12
- Verify date filter includes order dates

### Drag-and-drop not working

- Ensure `react-grid-layout` and `react-resizable` are installed
- Clear browser cache and refresh
- Check that grid layout CSS is imported

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [react-grid-layout Docs](https://react-grid-layout.github.io/react-grid-layout)
- [Recharts Gallery](https://recharts.org/en-US/examples)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Express.js Guide](https://expressjs.com)

---

## 📄 License

This project is provided as-is for educational and commercial use.

---

## 👥 Contributors

- Dashboard UI/UX Implementation
- Full-stack development (React + Node.js/Express)
- Database design and seeding

---

## 🎬 Demo Instructions

To create a demo video:

1. **Start both services:**

   ```bash
   # Terminal 1
   cd backend && npm start

   # Terminal 2
   cd frontend && npm start
   ```

2. **Navigate to dashboard** at `http://localhost:3000`

3. **Showcase features:**
   - Click "Configure Dashboard"
   - Add multiple widget types
   - Drag widgets to reposition
   - Adjust date filter to show data changes
   - Apply table filter to show filtering capability
   - Edit an order to show CRUD operations

4. **Highlight capabilities:**
   - 7 different visualization types
   - Responsive layout that adapts to screen size
   - Interactive filtering and exploration
   - Professional dark theme design
   - Smooth animations and transitions

---

**Last Updated**: March 2026  
**Version**: 1.0.0
