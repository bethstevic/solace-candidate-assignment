# Frontend Structure

## Outstanding

### Todo items:
- Set up CI/CD to run unit tests and lint on each PR push
- Resolve critical dependency warning
- Replace `any` types with actual type script types

### Nice to haves:
- Pagination
- Caching for frequently searched terms
- Fuzzy searching

## Overview

The frontend has been restructured to follow clean architecture principles with proper separation of concerns. The main page (`page.tsx`) now acts as a minimal orchestrator, while individual components handle their own responsibilities including business logic.

## Components

### 1. Header Component (`src/app/components/Header.tsx`)
- **Purpose**: Displays the application header with branding
- **Responsibilities**: 
  - Render the main title
  - Display subtitle/tagline
  - Handle header styling
- **No business logic**: Pure presentation component

### 2. SearchBar Component (`src/app/components/search-bar.tsx`)
- **Purpose**: Handles user search input with complete search functionality
- **Responsibilities**:
  - Capture user input
  - Debounce search requests (300ms delay)
  - Make API calls to fetch filtered data
  - Handle loading states
  - Emit results to parent component
  - Handle reset functionality
  - Display current search term
- **Features**:
  - **Self-contained search logic**: Handles all API communication
  - Debounced search to prevent excessive API calls
  - Clean, modern UI with Tailwind CSS
  - Accessible form controls
  - Error handling for API failures

### 3. SearchTable Component (`src/app/components/SearchTable.tsx`)
- **Purpose**: Displays search results in a responsive table format
- **Responsibilities**:
  - Render advocate data in table format
  - Handle loading states
  - Display empty states
  - Format data presentation
- **Features**:
  - Responsive design
  - Loading indicators
  - Empty state messages
  - Hover effects
  - Specialty tags with styling

### 4. Main Page (`src/app/page.tsx`)
- **Purpose**: Minimal orchestrator that manages shared state
- **Responsibilities**:
  - Hold shared state (advocates, loading, search term)
  - Pass state setters to child components
  - Coordinate component layout
- **Minimal logic**: Only manages state, no business logic

## Data Flow

1. **User Input**: User types in SearchBar component
2. **Debouncing**: SearchBar debounces input (300ms delay)
3. **API Call**: SearchBar makes API request with search term
4. **Data Processing**: API filters data server-side
5. **State Update**: SearchBar updates parent state via callbacks
6. **Display**: SearchTable renders filtered results

## API Integration

### Search Endpoint: `/api/advocates`
- **Method**: GET
- **Query Parameters**: `search` (optional)
- **Response**: Filtered advocate data
- **Features**:
  - Server-side filtering
  - Case-insensitive search
  - Searches across multiple fields (name, city, degree, specialties, experience)

### Search Fields
- First Name
- Last Name
- City
- Degree
- Specialties (array)
- Years of Experience

## Type Safety

- **Shared Types**: `src/types/advocate.ts` contains the `Advocate` interface
- **Consistent Usage**: All components use the same type definitions
- **TypeScript**: Full type safety throughout the application

## Performance Optimizations

1. **Debounced Search**: Prevents excessive API calls during typing
2. **Server-side Filtering**: Only returns relevant data
3. **Efficient Rendering**: Components only re-render when necessary
4. **Responsive Design**: Optimized for different screen sizes

## Styling

- **Tailwind CSS**: Modern, utility-first CSS framework
- **Consistent Design**: Unified color scheme and spacing
- **Accessibility**: Proper ARIA labels and semantic HTML
- **Responsive**: Mobile-first design approach

## Benefits of This Structure

1. **Maintainability**: Clear separation of concerns
2. **Reusability**: Components can be easily reused
3. **Testability**: Each component can be tested independently
4. **Scalability**: Easy to add new features or modify existing ones
5. **Performance**: Optimized for large datasets
6. **User Experience**: Real-time search with proper loading states
7. **Clean Architecture**: Business logic contained within appropriate components

## Component Responsibilities

### SearchBar (High Responsibility)
- ✅ Handles user input
- ✅ Manages API calls
- ✅ Handles loading states
- ✅ Debounces requests
- ✅ Error handling
- ✅ UI presentation

### Page (Low Responsibility)
- ✅ Manages shared state
- ✅ Coordinates components
- ❌ No business logic
- ❌ No API calls
- ❌ No display logic

### SearchTable (Medium Responsibility)
- ✅ Displays data
- ✅ Handles presentation states
- ✅ Formats data
- ❌ No business logic
- ❌ No API calls

This architecture follows the principle of **"smart components"** where components that need to handle complex logic (like SearchBar) are self-contained, while keeping the page component as a simple orchestrator.
