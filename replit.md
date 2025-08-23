# Tour Application System

## Overview

This is a Korean tour application system built as a full-stack web application. The system allows users to submit tour applications through a comprehensive form interface with personal information, emergency contacts, tour preferences, and payment details. Applications are stored both locally and automatically synced to Google Sheets for external management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern component-based UI built with React 18 and TypeScript for type safety
- **shadcn/ui Component Library**: Comprehensive UI components built on Radix UI primitives with Tailwind CSS styling
- **Form Management**: React Hook Form with Zod validation for robust form handling and client-side validation
- **State Management**: TanStack Query for server state management and API caching
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system variables and Korean font support (Noto Sans KR)

### Backend Architecture
- **Express.js Server**: RESTful API server with middleware for logging, error handling, and request parsing
- **TypeScript**: Full type safety across the backend with shared schema definitions
- **Modular Storage Interface**: Abstracted storage layer supporting both in-memory and database implementations
- **API Design**: Clean REST endpoints for tour application CRUD operations

### Data Storage Solutions
- **Dual Storage Strategy**: 
  - Primary: In-memory storage for development with planned PostgreSQL migration
  - Secondary: Google Sheets integration for external data management
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL with migration support
- **Schema Validation**: Zod schemas shared between frontend and backend for consistent data validation

### External Dependencies
- **Google Sheets API**: Automatic backup and external access to tour applications
- **Neon Database**: PostgreSQL database service (configured but not yet implemented)
- **Radix UI**: Accessible component primitives for consistent UI behavior
- **Vite**: Fast development server and build tool with HMR support
- **ESBuild**: Fast bundling for production builds

### Key Design Decisions
- **Monorepo Structure**: Shared schema definitions between client and server prevent type mismatches
- **Progressive Enhancement**: Application works with in-memory storage and gracefully handles Google Sheets failures
- **Korean Localization**: Form labels, validation messages, and date formatting tailored for Korean users
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Type Safety**: End-to-end TypeScript ensures data consistency across the entire stack
- **Error Resilience**: Graceful fallbacks when external services (Google Sheets) are unavailable