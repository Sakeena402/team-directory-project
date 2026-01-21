# Project Structure Overview

Complete visual guide to the Team Directory project organization and file descriptions.

## Directory Tree

```
team-directory/
│
├── src/                           # Source code directory
│   ├── api/
│   │   └── employeeApi.ts        # 📡 API Service Layer
│   │                              # - Axios instance configuration
│   │                              # - getAllEmployees() method
│   │                              # - searchEmployees(query) method
│   │                              # - Error handling & interceptors
│   │
│   ├── components/               # 🧩 Reusable Components
│   │   ├── EmployeeCard.tsx     # Individual employee display card
│   │   │                         # - Gradient avatar with initials
│   │   │                         # - Hover animations (Framer Motion)
│   │   │                         # - Role display
│   │   │
│   │   ├── EmployeeTable.tsx    # Grid layout container
│   │   │                         # - Responsive columns (1-4)
│   │   │                         # - Loading spinner
│   │   │                         # - Empty state message
│   │   │
│   │   └── SearchBar.tsx        # Search input component
│   │                             # - Real-time search
│   │                             # - 300ms debounce
│   │                             # - Clear button with animation
│   │
│   ├── pages/
│   │   └── Home.tsx             # 🏠 Main Page
│   │                             # - Employee state management
│   │                             # - API data fetching
│   │                             # - Search logic
│   │                             # - Hero section & layout
│   │
│   ├── types/
│   │   └── Employee.ts          # 📝 TypeScript Interfaces
│   │                             # - Employee interface
│   │                             # - EmployeeListResponse
│   │                             # - ApiError
│   │
│   ├── App.tsx                  # 📦 Root Component
│   │                             # - Renders Home page
│   │
│   ├── main.tsx                 # ⚙️ Entry Point
│   │                             # - React DOM render
│   │                             # - CSS imports
│   │
│   └── index.css                # 🎨 Global Styles
│                                 # - Tailwind directives
│                                 # - Custom scrollbar
│                                 # - Global animations
│
├── index.html                   # 📄 HTML Template
│                                 # - Root div mounting point
│                                 # - Meta tags
│
├── public/                      # 🖼️ Static Assets (optional)
│
├── 📋 Configuration Files
│   ├── vite.config.ts          # Vite build tool configuration
│   ├── tsconfig.json           # TypeScript compiler options
│   ├── tsconfig.node.json      # TypeScript for build tools
│   ├── tailwind.config.js      # Tailwind CSS theme config
│   ├── postcss.config.js       # PostCSS plugins (Tailwind, Autoprefixer)
│   └── package.json            # Dependencies & scripts
│
├── 📚 Documentation
│   ├── README.md               # Project overview & features
│   ├── SETUP.md                # Installation & troubleshooting
│   ├── PROJECT_STRUCTURE.md    # This file
│   └── .env.example            # Environment variables template
│
├── .gitignore                  # Git ignore rules
└── 🚀 Ready to deploy!
```

## File Descriptions

### Source Code Files

#### `src/api/employeeApi.ts` (85 lines)
**Purpose:** API communication layer

**Key Features:**
- Axios instance with custom configuration
- Base URL: `http://localhost:8500/team-directory-project/backend/api/employees`
- Timeout: 10 seconds
- Response interceptor for error logging
- Two main methods:
  - `getAllEmployees()` - Fetches all employees
  - `searchEmployees(query)` - Searches by name
- Singleton pattern for reusability

**Methods:**
```typescript
getAllEmployees(): Promise<Employee[]>
searchEmployees(query: string): Promise<Employee[]>
```

#### `src/components/EmployeeCard.tsx` (96 lines)
**Purpose:** Display individual employee information

**Features:**
- Framer Motion animations
- Gradient avatar (initials from name)
- Role display
- Hover effects (scale, gradient accent, shadow)
- Responsive padding
- Professional card design

**Props:**
```typescript
interface EmployeeCardProps {
  employee: Employee;
  index: number;  // For staggered animations
}
```

#### `src/components/SearchBar.tsx` (96 lines)
**Purpose:** Real-time search input component

**Features:**
- Focus state animations
- 300ms debounce to prevent excessive API calls
- Clear button (animated)
- Icon color change on focus
- Smooth border animation

**Props:**
```typescript
interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}
```

#### `src/components/EmployeeTable.tsx` (76 lines)
**Purpose:** Grid container for employee cards

**Features:**
- Responsive grid (1-4 columns)
- Loading state with spinner animation
- Empty state message
- Staggered card animations
- Proper spacing and gaps

**Props:**
```typescript
interface EmployeeTableProps {
  employees: Employee[];
  isLoading: boolean;
}
```

#### `src/pages/Home.tsx` (166 lines)
**Purpose:** Main application page

**Features:**
- Employee state management
- API data fetching on mount
- Search handling with debounce
- Error handling and display
- Hero section with gradient text
- Background animations
- Employee count display
- Last updated timestamp

**State Variables:**
- `employees[]` - All fetched employees
- `filteredEmployees[]` - Search results
- `isLoading` - Loading state
- `error` - Error message
- `searchQuery` - Current search text

#### `src/types/Employee.ts` (26 lines)
**Purpose:** TypeScript type definitions

**Interfaces:**
```typescript
Employee {
  ID: number;
  FIRSTNAME: string;
  LASTNAME: string;
  ROLE: string;
}

EmployeeListResponse {
  data: Employee[];
  total: number;
}

ApiError {
  message: string;
  code?: string;
}
```

#### `src/App.tsx` (12 lines)
**Purpose:** Root component

Simple wrapper that renders the Home page.

#### `src/main.tsx` (11 lines)
**Purpose:** Application entry point

- Creates React root
- Renders App component
- Imports global CSS

#### `src/index.css` (35 lines)
**Purpose:** Global styles and Tailwind directives

- Tailwind base, components, utilities
- Custom scrollbar styling
- Smooth scroll behavior
- Custom animation keyframes

### Configuration Files

#### `vite.config.ts`
- React plugin configuration
- Dev server on port 5173
- Auto-open browser on start

#### `tsconfig.json`
- ES2020 target
- React JSX support
- Strict mode enabled
- No unused variables warnings

#### `tailwind.config.js`
- Custom color palette (primary, accent, neutral)
- Custom animations (fadeIn, slideUp)
- Content paths configured
- Extended theme values

#### `postcss.config.js`
- Tailwind CSS plugin
- Autoprefixer for cross-browser support

#### `package.json`
- Dependencies: react, react-dom, framer-motion, axios, tailwindcss
- Dev dependencies: vite, typescript, @vitejs/plugin-react
- Scripts: dev, build, preview

### Documentation Files

#### `README.md`
- Project overview
- Features list
- Quick start guide
- API documentation
- Technology stack
- Accessibility details

#### `SETUP.md`
- Prerequisites
- Step-by-step installation
- Environment configuration
- Troubleshooting guide
- Development commands
- Performance tips

#### `.env.example`
- Template for environment variables
- API base URL configuration
- Timeout settings

## Data Flow Diagram

```
┌──────────────────────────┐
│   src/main.tsx           │ Entry point
│   (React DOM render)     │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│   src/App.tsx            │ Root component
│   (Renders Home)         │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│   src/pages/Home.tsx     │ Main page
│   - useState/useEffect   │
│   - API calls            │
│   - Search logic         │
└────────────┬─────────────┘
             │
    ┌────────┴────────┐
    │                 │
    ▼                 ▼
┌──────────────┐  ┌──────────────┐
│  SearchBar   │  │Employee Table│
│  Component   │  │  Component   │
└────────┬─────┘  └──────┬───────┘
         │               │
         │          ┌────▼────┐
         │          │          │
         │    ┌─────▼──────────▼─────┐
         │    │                      │
         ▼    ▼                      ▼
      ┌──────────────────────────────┐
      │  API Layer (employeeApi.ts)  │
      │  - getAllEmployees()         │
      │  - searchEmployees(q)        │
      └──────────┬───────────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ ColdFusion Backend │
        │ Port 8500          │
        └────────────────────┘
```

## Responsive Design Breakpoints

The application uses Tailwind CSS breakpoints:

```
Mobile (default)    - 1 column
SM (≥640px)        - 1 column
MD (≥768px)        - 2 columns
LG (≥1024px)       - 3 columns
XL (≥1280px)       - 4 columns
```

## Color Palette

| Variable | Color | Usage |
|----------|-------|-------|
| primary-500 | #0ea5e9 | Main actions, hover states |
| accent-500 | #8b5cf6 | Complementary elements |
| neutral-50 | #f8fafc | Background |
| neutral-900 | #0f172a | Text |

## Performance Optimizations

1. **Search Debouncing** - 300ms delay to reduce API calls
2. **Staggered Animations** - Cards animate sequentially
3. **GPU Acceleration** - Using Framer Motion transforms
4. **Efficient Re-renders** - React hooks optimization
5. **Lazy Imports** - Code can be split for production

## File Size Reference

| File | Size | Purpose |
|------|------|---------|
| employeeApi.ts | ~3KB | API service |
| EmployeeCard.tsx | ~3KB | Card component |
| SearchBar.tsx | ~3KB | Search component |
| EmployeeTable.tsx | ~2KB | Grid component |
| Home.tsx | ~5KB | Main page |
| Total (minified) | ~15KB | Production bundle |

## Extension Points

### Easy to Extend:

1. **Add Filter Options** - Sort by role, department
2. **Employee Details Page** - Click to view full profile
3. **Pagination** - For large datasets
4. **Dark Mode** - Add theme toggle
5. **Export Data** - CSV/PDF export
6. **User Authentication** - Login system
7. **Employee Profiles** - Detailed views
8. **Advanced Search** - Multiple filters

## Best Practices Used

✅ Functional components with hooks
✅ TypeScript for type safety
✅ Proper error handling
✅ Responsive design
✅ Accessibility considerations
✅ Clean code structure
✅ Reusable components
✅ Environment configuration
✅ Performance optimizations
✅ Proper state management

## Development Workflow

```
1. Make changes to src/
2. Save file
3. Hot reload (automatic)
4. See changes in browser
5. Check browser console for errors
6. Ready to deploy!
```

---

**Start developing:** `npm run dev`
**Build for production:** `npm run build`
