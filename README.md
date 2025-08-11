# Xano Next.js Sample Web App

A modern, professional web application showcasing the integration of **Next.js 15** with **Xano backend**, featuring beautiful UI components and secure authentication.

## ✨ Features

- **Modern Authentication System** - Complete user registration, login, and profile management
- **Jobs Management** - Post, browse, and manage job listings
- **Beautiful UI Components** - Built with shadcn/ui and Tailwind CSS
- **TypeScript Support** - Full type safety throughout the application
- **Responsive Design** - Mobile-first approach with modern design patterns
- **Secure Backend Integration** - Xano-powered authentication and data management
- **Server Actions** - Next.js 15 server-side functionality
- **Form Validation** - Client-side validation with react-hook-form and Zod

## 🚀 Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Backend**: Xano (Backend-as-a-Service)
- **Forms**: react-hook-form with Zod validation
- **Icons**: Lucide React
- **Notifications**: Sonner toast notifications

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Xano account and project

## 🛠️ Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd xano-next-setup
npm install
```

### 2. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Xano Backend Configuration
XANO_API_URL=https://your-project.xano.io/api
XANO_AUTH_API_GROUP_ID=your_auth_api_group_identifier
XANO_JOB_API_GROUP_ID=your_job_api_group_identifier

# Next.js Configuration
NODE_ENV=development
```

**Important**: 
- Replace `your-project.xano.io` with your actual Xano project URL
- Replace `your_auth_api_group_identifier` with your actual auth API group identifier from Xano
- Replace `your_job_api_group_identifier` with your actual job API group identifier from Xano

**Environment Variable Naming Convention**:
The `buildBaseApiUrl` function automatically constructs environment variable names using this pattern:
- For `buildBaseApiUrl('job')` → looks for `XANO_JOB_API_GROUP_ID`
- For `buildBaseApiUrl('user')` → looks for `XANO_USER_API_GROUP_ID`
- For `buildBaseApiUrl('auth')` → looks for `XANO_AUTH_API_GROUP_ID`

### 3. Xano Backend Setup

In your Xano project, ensure you have:

1. **Authentication API endpoints**:
   - `POST /auth/signup` - User registration
   - `POST /auth/login` - User authentication
   - `GET /auth/me` - Get current user info

2. **Jobs API endpoints** (in your job API group):
   - `GET /job` - Get all jobs
   - `POST /job` - Create new job
   - `GET /job/:id` - Get job by ID
   - `PUT /job/:id` - Update job
   - `DELETE /job/:id` - Delete job
   - `GET /job/my` - Get user's posted jobs

3. **Database tables**:
   - **Users table** with fields: `id`, `email`, `name`, `created_at`, `updated_at`
   - **Jobs table** with fields: `id`, `created_at`, `title`, `description`, `salary`, `hirer_id`

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🏗️ Project Structure

```
xano-next-setup/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── auth/          # Authentication endpoints
│   ├── jobs/              # Jobs functionality
│   │   ├── components/    # Job-specific components
│   │   ├── post/          # Job posting page
│   │   ├── [id]/          # Job details page
│   │   └── page.tsx       # Jobs listing page
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── profile/           # User profile page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # Reusable components
│   ├── ui/                # shadcn/ui components
│   └── navigation.tsx     # Navigation component
├── lib/                    # Utility functions
│   ├── auth.ts            # Authentication utilities
│   ├── jobs.ts            # Jobs utilities and types
│   └── utils.ts           # General utilities
└── actions/                # Server actions
    ├── auth.ts            # Authentication actions
    └── jobs.ts            # Jobs actions
```

## 🔐 Authentication Flow

1. **User Registration**: Users can create accounts with name, email, and password
2. **User Login**: Secure authentication with email and password
3. **Session Management**: HTTP-only cookies for secure session handling
4. **Protected Routes**: Automatic authentication checks and redirects
5. **User Profile**: Display and manage user information

## 💼 Jobs Feature

1. **Browse Jobs**: View all available job listings (available to everyone)
2. **Post Jobs**: Create new job postings (authenticated users only)
3. **Edit Jobs**: Modify existing job postings (job owners only)
4. **Delete Jobs**: Remove job postings with confirmation dialog (job owners only)
5. **Job Details**: View comprehensive job information
6. **Manage Jobs**: Edit or delete jobs you've posted
7. **Search & Filter**: Find jobs by keywords and salary range

### Jobs Schema
```typescript
interface Job {
  id: string;           // UUID
  created_at: string;   // Timestamp
  title: string;        // Job title
  description: string;  // Job description
  salary: number;       // Salary amount
  hirer_id: string;     // UUID of user who posted the job (auto-set)
}
```

**Note**: When creating a job, only `title`, `description`, and `salary` need to be provided. The `hirer_id` is automatically set to the current authenticated user's ID.

### Access Control
- **Public Access**: Anyone can browse and view job listings
- **Authenticated Users**: Can post new jobs, edit/delete their own jobs
- **Job Owners**: Full CRUD operations on their posted jobs
- **Confirmation Dialogs**: Safe deletion with shadcn AlertDialog components

### Search & Filtering
The jobs feature includes powerful search and filtering capabilities that integrate with your Xano backend:

- **Text Search**: Search jobs by title and description keywords
- **Salary Range**: Filter by minimum and maximum salary
- **Real-time Results**: Instant filtering with URL-based state management
- **Filter Persistence**: Search parameters are maintained in the URL
- **Clear Filters**: Easy reset of all applied filters
- **Results Count**: Shows how many jobs match your criteria

**Search Parameters**:
- `search`: Text query for job title and description
- `min_salary`: Minimum salary filter (USD)
- `max_salary`: Maximum salary filter (USD)

**Example API Call**:
```
GET /api/jobs?search=software&min_salary=50000&max_salary=100000
```

## 🎨 UI Components

The application uses shadcn/ui components for a consistent, professional appearance:

- **Cards** - Content containers with proper spacing
- **Buttons** - Interactive elements with multiple variants
- **Forms** - Accessible form components with validation
- **Inputs** - Styled input fields with icons
- **Navigation** - Responsive navigation header
- **Badges** - Status indicators and labels

## 🔧 Customization

### Adding New Components

```bash
npx shadcn@latest add [component-name]
```

### Styling

The app uses Tailwind CSS with CSS variables for theming. Customize colors and styles in `app/globals.css`.

### Adding New Pages

Create new pages in the `app/` directory following the App Router pattern.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📱 Responsive Design

The application is built with a mobile-first approach and includes:
- Responsive navigation
- Mobile-optimized forms
- Touch-friendly interactions
- Adaptive layouts for all screen sizes

## 🔒 Security Features

- HTTP-only cookies for session management
- Secure password handling
- Protected API routes
- Input validation and sanitization
- CSRF protection through proper token handling

## 🤝 Contributing

This is a sample application, but if you'd like to contribute improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

For issues or questions:
- Check the [Next.js documentation](https://nextjs.org/docs)
- Review [Xano documentation](https://docs.xano.com)
- Open an issue in this repository

---

**Built with ❤️ using Next.js 15, Xano, and shadcn/ui**
