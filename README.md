# K&Co. Cloud Spend Viewer

A simple web application to view and analyze cloud infrastructure costs across AWS and GCP.

## Overview

This application allows users to:
- View cloud cost data in a sortable table
- Filter data by cloud provider, team, environment, and month
- See summary statistics including total spend and spend by provider
- Reset filters to view all data

## Screenshots

### Main View (No Filters)
![Cloud Spending Viewer - Main View](Cloud_Spending_Viewer_index.html_no_filters.png)

### Filtered and Sorted View
![Cloud Spending Viewer - Filters & Sorting](Cloud_Spending_Viewer_index.html_filters&amp;sorting.png)

## Tech Stack

- **Frontend**: HTML, CSS (Bootstrap 5), Vanilla JavaScript
- **Data Source**: Mock API (MockAPI.io)
- **Approach**: Front-end only with external mock API

## Project Structure

```
K&Co.Cloud_Spend_Viewer_FirstDraft/
├── index.html          # Main HTML structure
├── app.js              # Application logic
├── styles.css          # Custom styles
└── README.md           # This file
```

## Features Implemented

### ✅ Completed Features

1. **Data Table View**
   - Displays cloud spend data with columns: Date, Cloud Provider, Service, Team, Environment, Cost
   - Sortable by Date and Cost (ascending/descending)
   - Visual indicators (↑↓) show current sort direction

2. **Filtering System**
   - Filter by Cloud Provider (AWS, GCP, All)
   - Filter by Team (dynamically populated from data)
   - Filter by Environment (prod, staging, dev, All)
   - Filter by Month (YYYY-MM format)
   - Reset button to clear all filters

3. **Summary Section**
   - Total spend across filtered data
   - Breakdown of spend by cloud provider

4. **UX Features**
   - Loading state ("Loading data...")
   - Empty state ("No data found for this filter.")
   - Error handling for API failures
   - Clean, responsive layout (30% filters/summary, 70% data table)
   - Light blue buttons with white text

## How to Run

1. **Open the application**
   - Simply open `index.html` in a web browser
   - No build process or server required

2. **Data Source**
   - The app fetches data from: `https://6931523d11a8738467ce35bf.mockapi.io/KnCo/Data/`
   - Data is loaded automatically on page load

## Assumptions

1. **Data Format**
   - Dates are in `YYYY-MM-DD` format
   - Cost values are numeric (USD)
   - All required fields (date, cloud_provider, service, team, env, cost_usd) are present in API response

2. **Browser Compatibility**
   - Modern browsers with ES6+ support (async/await, arrow functions)
   - No IE11 support

3. **Data Volume**
   - Designed for small to medium datasets (< 1000 records)
   - All data is loaded at once (no pagination)

4. **Sorting**
   - Date sorting works via string comparison (relies on YYYY-MM-DD format)
   - Only Date and Cost columns are sortable

5. **Filtering**
   - Filters work with AND logic (all selected filters must match)
   - Month filter matches YYYY-MM prefix of date field

## What's Done

- ✅ Data fetching from mock API
- ✅ Dynamic filter population based on data
- ✅ Multi-filter functionality (cloud, team, env, month)
- ✅ Sortable table (date and cost columns)
- ✅ Summary calculations (total and by provider)
- ✅ Loading and error states
- ✅ Reset filters functionality
- ✅ Responsive layout
- ✅ Clean UI with Bootstrap styling

## What's Not Done

- ❌ Backend implementation (using mock API instead)
- ❌ Pagination (all data displayed at once)
- ❌ Export functionality (CSV/Excel download)
- ❌ Date range picker (using month dropdown instead)
- ❌ Charts/visualizations
- ❌ Sorting on all columns (only date and cost)
- ❌ Data persistence/editing

## Code Highlights

- **No external dependencies** except Bootstrap for styling
- **Vanilla JavaScript** - no frameworks required
- **Clean separation** - HTML structure, JS logic, CSS styling in separate files
- **Commented code** for better understanding
- **Error handling** for API failures

## Future Enhancements

If given more time, the following could be added:
- Chart visualizations (pie chart for provider breakdown, line chart for trends)
- Export to CSV functionality
- date filtering (date range picker)
- Pagination for large datasets
- Search functionality
- Additional summary metrics (average cost, top services)
- Dark mode toggle


