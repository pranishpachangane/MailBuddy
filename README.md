# Email Smart Assistant

A full-stack web application that processes incoming emails using AI to automatically categorize, prioritize, and suggest replies. The system connects to users' email accounts via IMAP, analyzes email content using LangChain and LLMs, and provides intelligent features like natural language search and conversation tracking.

---

## Project Overview

### Description
Email Smart Assistant helps users manage their inbox more efficiently by automatically organizing emails and providing quick reply suggestions. The application connects to email accounts, fetches emails, uses AI to categorize and prioritize them, and provides natural language search capabilities.

### Target Users
- Professionals who receive many emails daily
- Students managing multiple email accounts
- Small business owners handling customer inquiries
- Anyone looking to improve email productivity

### Core Value Proposition
- **Automatic Organization**: Emails are automatically categorized without manual effort
- **Smart Prioritization**: Important emails are highlighted based on AI analysis
- **Quick Replies**: Get AI-suggested responses to common emails
- **Natural Search**: Find emails using natural language instead of keywords
- **Conversation Tracking**: Keep track of email threads and conversation history

---

## Technology Stack

### Frontend
- React 19
- Vite (build tool)
- Tailwind CSS (styling)
- React Router DOM (routing)
- Axios or Fetch (API calls)
- Firebase SDK (authentication)

### Backend
- Python 3.12+
- FastAPI (REST API)
- Uvicorn (ASGI server)
- Pydantic (data validation)
- imaplib (Python standard library for IMAP)
- email library (Python standard library for email parsing)

### Database
- SQLite (for email metadata, categories, priorities, and conversation tracking)

### Authentication
- Firebase Authentication (email/password)
- Firebase SDK in frontend

### AI/ML
- LangChain (basic chains for categorization, prioritization, reply generation)
- Google Gemini LLM (for text analysis and generation)
- Simple vector store (FAISS or ChromaDB) for semantic search embeddings

### Development Tools
- UV (Python package manager)
- npm (Node package manager)
- Git (version control)

---

## Features

- Connect email account via IMAP
- Auto-categorize emails using AI
- Prioritize important messages automatically
- Suggest quick replies for common emails
- Search emails using natural language
- Track conversation history and threads
- View email dashboard with categorized inbox
- Filter emails by category and priority
- View individual email details
- Manage email categories and settings

---

## Project Structure

```
email-smart-assistant/
├── project_details.md          # Complete project planning document
├── PROJECT-README.md           # This file - project overview and documentation
├── issues/                     # All project issues
│   ├── issue-01-project-setup.md
│   ├── issue-02-landing-page-ui.md
│   ├── issue-03-signup-page-ui.md
│   ├── issue-04-login-page-ui.md
│   ├── issue-05-firebase-auth-setup.md
│   ├── issue-06-integrate-signup-firebase.md
│   ├── issue-07-integrate-login-firebase.md
│   ├── issue-08-dashboard-ui.md
│   ├── issue-09-connect-email-account.md
│   ├── issue-10-fetch-emails.md
│   ├── issue-11-display-emails.md
│   ├── issue-12-email-detail-view.md
│   ├── issue-13-categorize-emails.md
│   ├── issue-14-prioritize-emails.md
│   ├── issue-15-reply-suggestions.md
│   ├── issue-16-natural-language-search.md
│   ├── issue-17-conversation-threading.md
│   ├── issue-18-category-management.md
│   └── issue-19-final-testing.md
└── Backend/                   # FastAPI backend (to be created)
└── Frontend/                   # React frontend (to be created)
```

---

## Issue Flow Overview

### Foundation Phase (Issues 1-8)
**Issues 1-8** establish the project foundation:
- **Issue #01**: Project setup and repository structure
- **Issue #02**: Landing page UI (static)
- **Issue #03**: Signup page UI (static)
- **Issue #04**: Login page UI (static)
- **Issue #05**: Firebase Auth setup and configuration
- **Issue #06**: Integrate signup with Firebase
- **Issue #07**: Integrate login with Firebase
- **Issue #08**: Dashboard UI with protected routes

### Core Features Phase (Issues 9-15)
**Issues 9-15** implement core email management features:
- **Issue #09**: Connect email account (Combined Frontend + Backend)
- **Issue #10**: Fetch emails from IMAP (Backend)
- **Issue #11**: Display emails in dashboard (Backend + Frontend integration)
- **Issue #12**: Email detail view (Combined Frontend + Backend)
- **Issue #13**: Categorize emails using AI (Backend + LLM)
- **Issue #14**: Prioritize emails using AI (Backend + LLM)
- **Issue #15**: Reply suggestions (Combined Frontend + Backend + LLM)

### Advanced Features Phase (Issues 16-18)
**Issues 16-18** add advanced functionality:
- **Issue #16**: Natural language search (Combined Frontend + Backend + LLM)
- **Issue #17**: Conversation threading (Backend + Frontend integration)
- **Issue #18**: Category management (Combined Frontend + Backend)

### Testing Phase (Issue 19)
**Issue #19** ensures everything works together:
- **Issue #19**: Final testing and application flow verification

---

## API Endpoints Reference

### Email Account Management
- `POST /api/email-accounts` - Connect email account (Protected, No LLM)
- `GET /api/email-accounts` - Get user's email accounts (Protected, No LLM)
- `DELETE /api/email-accounts/:id` - Disconnect email account (Protected, No LLM)

### Email Operations
- `POST /api/emails/fetch` - Fetch emails from account (Protected, No LLM)
- `GET /api/emails` - Get all user emails (Protected, No LLM)
- `GET /api/emails/:id` - Get single email details (Protected, No LLM)
- `DELETE /api/emails/:id` - Delete email (Protected, No LLM)

### AI-Powered Features
- `POST /api/emails/:id/categorize` - Categorize email (Protected, LLM Required)
- `POST /api/emails/:id/prioritize` - Prioritize email (Protected, LLM Required)
- `POST /api/emails/:id/suggest-reply` - Generate reply suggestions (Protected, LLM Required)
- `GET /api/emails/search` - Natural language search (Protected, LLM Required)

### Conversation Threading
- `GET /api/emails/threads/:threadId` - Get conversation thread (Protected, No LLM)

### Category Management
- `GET /api/categories` - Get email categories (Protected, No LLM)
- `POST /api/categories` - Create custom category (Protected, No LLM)

---

## Frontend Pages and Routes

| Page Name | Route | Protected | Purpose |
|-----------|-------|-----------|---------|
| Landing | / | No | Welcome page with app info |
| Signup | /signup | No | User registration |
| Login | /login | No | User authentication |
| Dashboard | /dashboard | Yes | Main email inbox view |
| Email Detail | /emails/:id | Yes | View single email |
| Email Accounts | /email-accounts | Yes | Manage connected accounts |
| Search | /search | Yes | Natural language search |
| Settings | /settings | Yes | User settings and categories |

---

## Key Components

### Authentication Components
- `Navbar` - Navigation header with user info
- `SignupForm` - User registration form
- `LoginForm` - User authentication form
- `ProtectedRoute` - Route protection wrapper

### Email Display Components
- `EmailList` - List of emails
- `EmailCard` - Individual email card
- `EmailDetail` - Full email view
- `CategoryBadge` - Category indicator
- `PriorityBadge` - Priority indicator

### Filter and Search Components
- `CategoryFilter` - Filter by category
- `PriorityFilter` - Filter by priority
- `SearchBar` - Search input
- `SearchResults` - Search results display

### Email Management Components
- `EmailAccountList` - List of connected accounts
- `ConnectAccountForm` - Connect new account form
- `ReplySuggestions` - AI-generated reply suggestions
- `ThreadView` - Conversation thread display

### Settings Components
- `CategoryManager` - Manage categories
- `SettingsPanel` - Settings interface

### Utility Components
- `LoadingSpinner` - Loading indicator
- `ErrorMessage` - Error display
- `Hero` - Hero section
- `Features` - Features showcase
- `Footer` - Footer component

---

## Database Schema (High-Level)

### Tables
- **email_accounts** - Connected email account configurations
- **emails** - Email metadata and content
- **categories** - Email categories (default and custom)
- **email_categories** - Links emails to categories
- **priorities** - Priority assignments for emails
- **threads** - Email conversation threads
- **email_threads** - Links emails to threads

**Note:** Specific field names and relationships are designed by students during implementation.

---

## User Journey

1. **First Visit**: User lands on landing page, sees features, clicks "Sign Up"
2. **Registration**: User creates account via Firebase, redirected to login
3. **Login**: User authenticates, redirected to dashboard
4. **Connect Email**: User connects email account via IMAP credentials
5. **Fetch Emails**: System fetches emails from IMAP, stores in database
6. **View Dashboard**: User sees categorized and prioritized emails
7. **Email Detail**: User clicks email to view details, reply suggestions, and thread
8. **Search**: User searches emails using natural language
9. **Manage**: User manages categories and settings

---

## Development Workflow

1. **Start with Issue #01**: Set up project structure and development environment
2. **Complete Foundation**: Work through Issues #02-08 to establish UI and authentication
3. **Build Core Features**: Implement Issues #09-15 for email management and AI features
4. **Add Advanced Features**: Complete Issues #16-18 for search, threading, and management
5. **Final Testing**: Complete Issue #19 to verify everything works together

---

## Key Learning Areas

### Frontend
- React components and hooks
- React Router for navigation
- Firebase Authentication integration
- Form handling and validation
- API integration with fetch/axios
- Responsive design with Tailwind CSS

### Backend
- FastAPI endpoint creation
- SQLite database operations
- IMAP email fetching
- Email parsing and processing
- LangChain integration
- LLM API usage

### AI/ML
- LangChain chains for text analysis
- LLM prompt engineering
- Semantic search with embeddings
- Vector store operations
- Text generation with LLMs

---

## Important Notes

- **Authentication**: All authentication is handled by Firebase SDK in the frontend. No backend auth endpoints are needed.
- **Email Storage**: Email credentials are stored securely. Students decide on encryption approach.
- **AI Processing**: All AI features use LangChain with Google Gemini LLM. Keep implementations simple.
- **Database**: SQLite is used for all application data. Students design their own schemas.
- **IMAP**: Python's standard library (imaplib) is used for email fetching. Keep it simple.

---

## Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- [LangChain Documentation](https://python.langchain.com/docs/get_started/introduction)
- [Python imaplib Documentation](https://docs.python.org/3/library/imaplib.html)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

## Success Criteria

### Technical Success
- All endpoints work correctly
- Firebase authentication functions properly
- IMAP connection and email fetching works
- LLM integration provides accurate categorization and prioritization
- Semantic search returns relevant results
- Reply suggestions are useful and contextually appropriate
- Database operations are reliable
- Frontend is responsive and user-friendly
- Conversation threading works correctly

### Learning Success
- Students understand full-stack development
- Students can connect frontend to backend
- Students learn Firebase authentication
- Students understand IMAP and email processing
- Students learn LangChain integration basics
- Students understand semantic search with embeddings
- Students can debug and fix issues independently

---

## Next Steps

1. Review `project_details.md` for complete project specifications
2. Start with Issue #01 to set up the project
3. Work through issues sequentially, following dependencies
4. Test each feature as you build it
5. Complete Issue #19 for final verification

---

**Project Type**: NLP + Database  
**Difficulty**: Intermediate  
**Total Issues**: 19  
**Estimated Timeline**: 3-5 days per student
