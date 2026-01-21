# Team Directory Application

A professional, fully functional React TypeScript application for browsing and searching team members. Built with Vite, TailwindCSS, Framer Motion, and Radix UI components.

## 🎯 Features

- ✨ **Real-time Search** - Filter employees by first or last name
- 🎨 **Smooth Animations** - Framer Motion hover effects and transitions
- 📱 **Fully Responsive** - Mobile, tablet, and desktop support
- ⚡ **Performance Optimized** - Debounced search, efficient rendering
- 🎭 **Professional UI** - Modern color palette and typography
- ♿ **Accessible** - Semantic HTML and ARIA attributes
- 🔒 **Type Safe** - Full TypeScript support

## 📋 Project Structure

```
team-directory/
├── src/
│   ├── api/
│   │   └── employeeApi.ts          # API service for backend communication
│   ├── components/
│   │   ├── EmployeeCard.tsx        # Individual employee card with animations
│   │   ├── EmployeeTable.tsx       # Grid layout of employee cards
│   │   └── SearchBar.tsx           # Search input with debouncing
│   ├── pages/
│   │   └── Home.tsx                # Main directory page
│   ├── types/
│   │   └── Employee.ts             # TypeScript interfaces
│   ├── App.tsx                     # Root component
│   ├── main.tsx                    # Application entry point
│   └── index.css                   # Tailwind CSS + global styles
├── index.html                      # HTML template
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
├── vite.config.ts                  # Vite configuration
└── README.md                       # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone or extract the project**
   ```bash
   cd team-directory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Ensure backend is running**
   - Make sure your ColdFusion API server is running on `http://localhost:8500`
   - Verify the endpoint: `GET http://localhost:8500/team-directory-project/backend/api/employees/EmployeeController.cfc?method=getAll`

### Development

```bash
npm run dev
```

The application will open automatically at `http://localhost:5173`

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🔌 API Integration

The application communicates with a ColdFusion backend at `http://localhost:8500/team-directory-project/backend/api/employees/`

### Endpoints

**Get All Employees**
```
GET /EmployeeController.cfc?method=getAll
Response: { data: Employee[], total: number }
```

**Search Employees**
```
GET /EmployeeController.cfc?method=search&q=john
Response: { data: Employee[], total: number }
```

### Employee Object

```typescript
{
  ID: number;
  FIRSTNAME: string;
  LASTNAME: string;
  ROLE: string;
}
```

## 🎨 UI Components

### EmployeeCard
- Displays individual employee information
- Hover animations with Framer Motion
- Gradient avatar with initials
- Responsive design

### SearchBar
- Real-time search input
- 300ms debouncing to reduce API calls
- Animated clear button
- Focus state animations

### EmployeeTable
- Grid layout (1-4 columns responsive)
- Loading state with spinner
- Empty state message
- Staggered card animations

## 🛠 Technology Stack

- **React 18.3** - UI library
- **TypeScript 5.3** - Type safety
- **Vite 5.0** - Build tool and dev server
- **TailwindCSS 3.4** - Utility-first CSS
- **Framer Motion 11** - Animation library
- **Axios 1.6** - HTTP client
- **Radix UI** - Accessible UI primitives

## 🎭 Styling

### Color Palette

- **Primary** - Sky blue (#0ea5e9) for main actions and highlights
- **Accent** - Purple (#8b5cf6) for complementary elements
- **Neutral** - Gray scale for typography and backgrounds

All colors are configurable in `tailwind.config.js`

### Tailwind Features

- Custom animations (fadeIn, slideUp)
- Extended color palette
- Responsive breakpoints (sm, md, lg, xl)
- Utility-first approach

## 🚨 Error Handling

The application gracefully handles:
- Network errors with user-friendly messages
- API timeouts
- Empty results
- Backend connection issues

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels where appropriate
- Keyboard navigation support
- High contrast text
- Accessible color combinations

## 🔒 Type Safety

Full TypeScript support with:
- Employee interface definitions
- API response types
- Component prop types
- Error handling types

## 📊 Performance

- Debounced search (300ms)
- Staggered component animations
- Efficient re-renders with React hooks
- CSS-based animations (GPU accelerated)
- Lazy loading ready

## 🐛 Debugging

The API service includes console logging for debugging:
```typescript
console.log("[v0] API call starting...");
console.error("[Home] Error fetching employees:", err);
```

## 📝 Code Quality

- ESLint ready
- TypeScript strict mode
- Proper error boundaries
- Clean component architecture
- Reusable utilities

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [TailwindCSS Docs](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Radix UI](https://www.radix-ui.com)

## 📄 License

Feel free to use this project as a starter template for your applications.

## 💡 Tips

- Modify colors in `tailwind.config.js` to match your brand
- Adjust animation timings in component files
- Update the API base URL in `src/api/employeeApi.ts`
- Add environment variables for different backends (.env files)

---

Built with ❤️ for professional team collaboration
