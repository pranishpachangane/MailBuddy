# MailBuddy - Testing and Application Flow Documentation

This document provides a comprehensive overview of the application flow, routes, API endpoints, and verification steps for MailBuddy.

## 1. Pages and Routes

| Page Name | Route | Protected | Data Displayed | Components Used |
| :--- | :--- | :--- | :--- | :--- |
| **Landing** | `/` | No | Static content, Hero, Features | `Navbar`, `Hero`, `Features`, `Footer` |
| **Login** | `/login` | No | Login form | `LoginForm` |
| **Signup** | `/signup` | No | Signup form | `SignupForm` |
| **About** | `/about` | No | Project information | `Navbar`, `Footer` |
| **Dashboard** | `/dashboard` | **Yes** | User's emails, Search, Filters | `Sidebar`, `EmailList`, `EmailCard`, `ComposeModal` |
| **Email Detail** | `/email/:id` | **Yes** | Single email content, Thread, Reply | `EmailDetail`, `ThreadView`, `ReplySuggestions` |
| **Email Accounts**| `/email-accounts`| **Yes** | Connected email accounts list | `EmailAccountList`, `ConnectAccountForm` |
| **Settings** | `/settings` | **Yes** | App settings, Category manager | `CategoryManager` |
| **Profile** | `/profile` | **Yes** | User profile details | `Profile` |

## 2. API Endpoints (Backend)

| Method | Endpoint | Protected | Purpose | AI Integration |
| :--- | :--- | :--- | :--- | :--- |
| **Email Accounts** | | | | |
| `POST` | `/email-accounts` | Yes | Connect new email account | No |
| `GET` | `/email-accounts` | Yes | Get all connected accounts | No |
| `POST` | `/email-accounts/{id}/fetch`| Yes | Trigger email sync | **Yes** (Categorization/Prioritization) |
| `DELETE` | `/email-accounts/{id}` | Yes | Disconnect account | No |
| **Emails** | | | | |
| `GET` | `/emails` | Yes | Get emails (filters: folder, cat, etc.)| No |
| `POST` | `/emails/send` | Yes | Send new email (SMTP) | No |
| `GET` | `/emails/{id}` | Yes | Get single email detail | No |
| `GET` | `/emails/{id}/thread` | Yes | Get conversation thread | No |
| `DELETE` | `/emails/{id}` | Yes | Delete email (Soft/Hard) | No |
| `POST` | `/emails/{id}/categorize` | Yes | AI Categorization | **Yes** (Gemini) |
| `POST` | `/emails/{id}/prioritize` | Yes | AI Prioritization | **Yes** (Gemini) |
| `POST` | `/emails/{id}/suggestions`| Yes | Generate Reply Suggestions | **Yes** (Gemini) |
| **Search** | | | | |
| `GET` | `/search` | Yes | Semantic Search | **Yes** (Embeddings/Vector Store) |
| **Categories** | | | | |
| `GET` | `/categories` | Yes | Get user categories | No |
| `POST` | `/categories` | Yes | Create custom category | No |
| `PUT` | `/categories/{id}` | Yes | Update category | No |
| `DELETE` | `/categories/{id}` | Yes | Delete category | No |

## 3. User Interaction Flow

| User Action | What Happens | API Called | Result |
| :--- | :--- | :--- | :--- |
| **Sign Up** | User submits email/password | Firebase Auth | Redirects to `/login` |
| **Log In** | User submits credentials | Firebase Auth | Redirects to `/dashboard` |
| **Connect Account** | User enters IMAP creds | `POST /email-accounts` | Account added to list |
| **Sync Emails** | User clicks refresh | `POST .../fetch` | Emails fetched, AI processed, displayed |
| **View Email** | User clicks email card | `GET /emails/{id}` | Navigates to Detail view |
| **Read Thread** | User views detail | `GET .../thread` | Full conversation displayed in chronological order |
| **Search** | User types query | `GET /search` | Semantic results displayed |
| **Send Email** | User clicks Compose -> Send | `POST /emails/send` | Email sent via SMTP, success message shown |
| **Delete Email** | User clicks Delete | `DELETE /emails/{id}` | Email moved to Trash or deleted permanently |
| **Logout** | User clicks Logout | Firebase Auth | Redirects to `/` (Landing) |

## 4. Protected Routes
The following routes require the user to be logged in (redirect to `/login` otherwise):
- `/dashboard`
- `/email/:id`
- `/email-accounts`
- `/search`
- `/settings`
- `/profile`

## 5. Error Scenarios Tested

| Scenario | Expected Behavior | Verification Status |
| :--- | :--- | :--- |
| **Login with invalid credentials** | Show "Invalid email or password" error | ✅ Verified in `LoginForm.jsx` |
| **Signup - Existing Email** | Show "Email already in use" error | ✅ Verified in `SignupForm.jsx` |
| **Protected Route Access** | Redirect to `/login` if no session | ✅ Verified in `ProtectedRoute.jsx` |
| **API Failure (Fetch)** | Show "Failed to load emails" toast/alert | ✅ Verified in `Dashboard.jsx` |
| **Search Error** | Show "Failed to perform search" | ✅ Verified in `Dashboard.jsx` |
| **Form Validation** | Disable submit until valid | ✅ Verified in Auth forms (Formik/Manual validation) |

## 6. Responsive Design Verification

- **Sidebar:**
    - Desktop: Fixed sidebar.
    - Mobile: Hidden by default, toggles via hamburger menu (Drawer style).
- **Dashboard:**
    - Desktop: Table headers visible, grid layout.
    - Mobile: Headers hidden, card-based layout for emails.
- **Search:**
    - Desktop: Wide search bar in header.
    - Mobile: Compact search bar.

## 6. Manual Testing Checklist

- [x] **Authentication:** Signup -> Login -> Dashboard -> Logout flow works.
- [x] **Data Sync:** Connecting an account and fetching emails populates the database and vector store.
- [x] **AI Features:** Auto-categorization and prioritization run during fetch.
- [x] **Search:** Semantic search returns relevant results even without exact keyword matches.
- [x] **Navigation:** All sidebar links and protected routes function correctly.
- [x] **UI Polish:** Animations (Framer Motion) and Loading states (Skeleton) are present and smooth.

---
**Generated on:** 2026-02-11
**Version:** 1.0.0
