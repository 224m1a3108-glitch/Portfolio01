# Overview

This is a modern portfolio website for Giridhar K, a Computer Science Engineering student specializing in AI and Python development. The application is built as a full-stack web application with a React frontend and Express.js backend, featuring a futuristic dark theme design with interactive animations and dynamic visual effects. The portfolio showcases professional experience, education, projects, skills, and contact information through an immersive user experience.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript running on Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Styling**: Tailwind CSS with custom dark theme configuration and shadcn/ui component library
- **Animations**: Framer Motion for smooth animations, transitions, and interactive effects
- **UI Components**: Radix UI primitives with custom styling for accessibility and consistency
- **Form Handling**: React Hook Form with Zod schema validation for type-safe form management

## Backend Architecture
- **Runtime**: Node.js with TypeScript for type safety
- **Framework**: Express.js with custom middleware for request logging and error handling
- **Development Setup**: Custom Vite integration for hot module replacement and development server
- **API Structure**: RESTful API design with `/api` prefix routing
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema evolution
- **Connection**: Neon Database serverless PostgreSQL for cloud-hosted database
- **In-Memory Storage**: Fallback memory storage implementation for development and testing
- **Session Management**: Connect-pg-simple for PostgreSQL session storage

## Component Design System
- **Design Language**: Custom "super black" theme with electric blue accents inspired by Linear and GitHub
- **Typography**: Inter font for body text, JetBrains Mono for code elements
- **Color System**: HSL-based color variables with dark mode support and CSS custom properties
- **Layout**: CSS Grid and Flexbox with responsive breakpoints
- **Interactive Elements**: Custom cursor effects, particle backgrounds, and hover animations
- **Accessibility**: ARIA labels, semantic HTML, and keyboard navigation support

## Key Features
- **Interactive Hero Section**: Particle background with animated text effects and profile image
- **Skills Visualization**: Constellation-style interactive skill mapping with category-based connections
- **Project Showcase**: Modal-based project details with technology badges and feature highlights
- **Experience Timeline**: Animated timeline displaying education and work experience
- **Contact Form**: Validated contact form with toast notifications and loading states
- **Custom Animations**: Scroll-triggered animations, hover effects, and page transitions

# External Dependencies

## UI Framework Dependencies
- **@radix-ui/react-***: Complete set of accessible, unstyled UI primitives for building the component library
- **class-variance-authority**: Utility for creating consistent component variants and styling APIs
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **framer-motion**: Animation library for smooth transitions and interactive effects

## Backend Dependencies
- **express**: Web application framework for Node.js handling HTTP requests and middleware
- **drizzle-orm**: TypeScript ORM for PostgreSQL with compile-time type safety
- **@neondatabase/serverless**: Serverless PostgreSQL client for cloud database connectivity
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## Development Tools
- **vite**: Fast build tool and development server with hot module replacement
- **typescript**: Static type checking for both frontend and backend code
- **@replit/vite-plugin-***: Replit-specific plugins for development environment integration

## Form and Validation
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Validation resolver for integrating with schema validation libraries
- **zod**: TypeScript-first schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod for database schema validation

## Utility Libraries
- **date-fns**: Modern JavaScript date utility library for date manipulation
- **clsx**: Utility for constructing className strings conditionally
- **@types/three**: TypeScript definitions for Three.js (prepared for 3D graphics integration)