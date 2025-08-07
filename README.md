# Database Dashboard with Supabase

A modern React/TypeScript web application that connects to Supabase database and displays data in an interactive table with sorting, filtering, and search capabilities.

## Features

- 🔐 **Custom Authentication**: Email/password login with custom user credentials table
- 📊 **Interactive Data Table**: Display database records with sorting and filtering
- 🔍 **Advanced Search**: Search across multiple fields
- 🎛️ **Column Filtering**: Filter data by specific columns
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎨 **Modern UI**: Built with Tailwind CSS and Lucide React icons
- ⚡ **TypeScript**: Full type safety and better development experience
- 🔄 **Database Integration Ready**: Easy to connect to real databases (Supabase, PostgreSQL, etc.)

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Supabase** - Database integration (optional)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── components/
│   ├── DataTable.tsx      # Main data table component
│   └── Header.tsx         # Application header
├── services/
│   └── database.ts        # Database service layer
├── types/
│   └── index.ts           # TypeScript type definitions
├── App.tsx                # Main application component
├── index.tsx              # Application entry point
└── index.css              # Global styles with Tailwind
```

## Supabase Integration

This application is configured to work with Supabase database and includes authentication. Follow the setup guides to get started:

- **Database Setup**: See `SUPABASE_SETUP.md`
- **Authentication Setup**: See `AUTH_SETUP.md`

### Quick Setup

1. **Create environment file:**
   Create a `.env` file in the root directory with your Supabase credentials:
   ```
   REACT_APP_SUPABASE_URL=your_supabase_project_url
   REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

2. **Set up your database:**
   Run the SQL commands in `SUPABASE_SETUP.md` to create the users table.

3. **Start the application:**
   ```bash
   npm start
   ```

### Database Schema

The application works with two tables:

**Users Table:**
- `id` (INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY)
- `name` (TEXT NOT NULL)
- `email` (TEXT NOT NULL UNIQUE)
- `age` (INTEGER)
- `education` (TEXT)
- `created_at` (TIMESTAMPTZ DEFAULT now())

**Assessment Results Table:**
- `id` (INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY)
- `user_id` (INTEGER NOT NULL REFERENCES users(id))
- `holland_code` (VARCHAR(3) NOT NULL)
- `riasec_scores` (JSONB NOT NULL)
- `created_at` (TIMESTAMPTZ DEFAULT now())

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Customization

### Adding New Columns

1. **Update the User type** in `src/types/index.ts`
2. **Add the column** to the columns array in `src/components/DataTable.tsx`
3. **Update the database service** to include the new field

### Styling

The application uses Tailwind CSS. You can customize the design by:
- Modifying `tailwind.config.js`
- Adding custom CSS classes
- Using Tailwind's utility classes

### Data Formatting

Customize data formatting in the `DataTable` component:
- `formatSalary()` - Currency formatting
- `formatDate()` - Date formatting
- Add new formatters as needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE). 