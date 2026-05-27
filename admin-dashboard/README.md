# Admin Dashboard

A fully responsive admin dashboard built with vanilla HTML, CSS, and JavaScript featuring data visualization, table management, and theme switching.

## 📁 Project Structure

```
admin-dashboard/
├── index.html          # Main dashboard HTML
├── css/
│   └── style.css      # Complete styling with dark mode
├── js/
│   └── script.js      # Dashboard logic and charts
└── assets/            # Assets folder (for future use)
```

## ✨ Features Implemented

### Core Features
- ✅ Collapsible sidebar navigation with icons
- ✅ Top navbar with search, notifications, and profile
- ✅ Dashboard overview with 4 stat cards
- ✅ Animated statistics counters
- ✅ Multiple pages (Dashboard, Users, Products, Orders, Analytics, Settings)
- ✅ Smooth page transitions

### Sidebar Navigation
- 📈 Dashboard
- 👥 Users
- 📦 Products
- 🛒 Orders
- 📊 Analytics
- ⚙️ Settings
- 🚪 Logout

### Dashboard Stats Cards
- 👥 Total Users (with percentage change)
- 🛒 Total Orders (with percentage change)
- 💰 Total Revenue (with percentage change)
- 📊 Conversion Rate (with percentage change)

### Data Visualization (Canvas Charts)
- 📈 **Line Chart**: Revenue over time (12 months)
- 📊 **Bar Chart**: Orders per month (12 months)
- 🥧 **Pie Chart**: User distribution (Active/Inactive/Pending)
- ✨ Animated chart rendering
- 🎨 Custom-drawn charts (no external libraries)

### Table Management
- ✅ Users table with pagination
- ✅ Products table
- ✅ Orders table
- 🔍 Real-time search functionality
- 📄 Pagination controls
- 🎯 Action buttons (Edit, Delete, View)
- 🏷️ Status badges with colors

### UI/UX Features
- 🌓 Light/Dark mode toggle
- 📱 Fully responsive design
- ✨ Smooth transitions and animations
- 🎨 Active menu highlighting
- 📜 Custom scrollbars
- 🔔 Notification badge
- 👤 Profile dropdown menu
- 💾 LocalStorage for preferences

## 🎨 Design Highlights

### Color Scheme
- **Primary**: Indigo (#6366f1)
- **Success**: Green (#10b981)
- **Danger**: Red (#ef4444)
- **Warning**: Orange (#f59e0b)

### Layout
- Sidebar: 250px (collapsible to 70px)
- Responsive breakpoint: 768px
- Grid-based card layout
- Flexbox navigation

### Animations
- Fade-in page transitions
- Hover effects on cards and buttons
- Animated stat counters
- Smooth sidebar collapse

## 🚀 How to Use

1. Open `index.html` in any modern browser
2. No build tools or server required
3. All functionality works client-side

## 📊 Dashboard Pages

### 1. Dashboard (Home)
- 4 stat cards with animated counters
- 3 data visualization charts
- Overview of key metrics

### 2. Users Management
- Table with 50 generated users
- Search functionality
- Pagination (10 users per page)
- Edit and delete actions
- Status badges (Active/Inactive)

### 3. Products Management
- Table with 30 generated products
- Product details (ID, Name, Category, Price, Stock)
- Action buttons

### 4. Orders Management
- Table with 100 generated orders
- Order details (ID, Customer, Date, Amount, Status)
- Status badges (Pending/Active/Inactive)

### 5. Analytics
- Placeholder for advanced analytics

### 6. Settings
- Theme toggle switch
- Email notifications toggle
- Additional settings options

## 📈 Charts Implementation

### Line Chart (Revenue)
- 12-month revenue data
- Smooth line with data points
- Axis labels and grid
- Responsive canvas sizing

### Bar Chart (Orders)
- Monthly order counts
- Vertical bars with labels
- Color-coded bars
- Hover-ready design

### Pie Chart (Users)
- User distribution by status
- Color-coded segments
- Labels with values
- Percentage-based slices

## 🔧 JavaScript Features

### Class-Based Architecture
```javascript
class AdminDashboard {
    - Sidebar management
    - Page navigation
    - Theme switching
    - Data generation
    - Chart rendering
    - Table management
}
```

### Data Generation
- **Users**: 50 random users with roles and statuses
- **Products**: 30 products with categories and pricing
- **Orders**: 100 orders with dates and amounts

### LocalStorage
- Theme preference (light/dark)
- Sidebar state (collapsed/expanded)
- User preferences

### Animations
- Counter animation for stats
- Fade-in for page transitions
- Smooth chart rendering

## 📱 Responsive Design

### Desktop (> 768px)
- Full sidebar visible
- Multi-column grid layouts
- Expanded search bar

### Tablet (768px)
- Collapsible sidebar
- Adjusted grid columns
- Optimized spacing

### Mobile (< 768px)
- Hidden sidebar (toggle to show)
- Single column layouts
- Mobile-optimized navbar
- Stacked stat cards

## 🎯 Interactive Features

### Sidebar
- Click toggle button to collapse/expand
- Icons remain visible when collapsed
- Smooth transition animation
- Mobile overlay mode

### Navigation
- Click menu items to switch pages
- Active state highlighting
- Smooth page transitions
- No page reload

### Theme Toggle
- Click moon/sun icon to switch
- Instant theme change
- Preference saved in localStorage
- Consistent across sessions

### Profile Dropdown
- Click profile to open menu
- Click outside to close
- Profile, Settings, Logout options

### Search
- Real-time table filtering
- Case-insensitive search
- Searches all columns
- Instant results

### Pagination
- Navigate through pages
- Active page highlighting
- Dynamic page generation
- Configurable items per page

## 💾 Data Structure

### User Object
```javascript
{
    id: 1,
    name: "John Doe",
    email: "user@example.com",
    role: "Admin",
    status: "active"
}
```

### Product Object
```javascript
{
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 899,
    stock: 45
}
```

### Order Object
```javascript
{
    id: "ORD-1001",
    customer: "Customer 1",
    date: "1/15/2024",
    amount: 299,
    status: "pending"
}
```

## 🎨 Customization

### Change Primary Color
Edit in `css/style.css`:
```css
:root {
    --primary: #6366f1; /* Your color */
}
```

### Add New Page
1. Add HTML section with class "page"
2. Add navigation item with data-page attribute
3. Update switchPage() method if needed

### Modify Chart Data
Edit data arrays in chart rendering methods:
```javascript
const data = [30, 45, 35, 50, ...]; // Your data
```

## ✅ Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🎯 Future Enhancements

- Real-time data updates
- Export table data to CSV
- Advanced filtering options
- Drag & drop widgets
- Role-based access control
- Notification dropdown
- Skeleton loaders
- Chart tooltips
- Data refresh intervals
- Backend API integration

## 📦 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Grid, Flexbox, Variables, Animations
- **JavaScript (ES6+)**: Classes, Canvas API, LocalStorage
- **Canvas API**: Custom chart rendering
- **No frameworks or libraries**

## 🔐 Security Notes

⚠️ **Important**: This is a frontend-only demonstration. For production:
- Implement proper authentication
- Add authorization checks
- Validate all inputs
- Use HTTPS
- Implement CSRF protection
- Add rate limiting
- Secure API endpoints

## 📝 Code Structure

### HTML Organization
- Semantic structure
- Accessible markup
- Clean hierarchy
- Reusable components

### CSS Organization
- CSS variables for theming
- Mobile-first approach
- Component-based styling
- Smooth transitions

### JavaScript Organization
- Class-based architecture
- Modular methods
- Event delegation
- Clean separation of concerns

---

**Created with ❤️ using Vanilla JavaScript**
