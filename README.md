# 📝 Blog Website - React & Appwrite

A modern, full-stack blogging platform built with React and powered by Appwrite as a Backend-as-a-Service (BaaS). This application provides a seamless experience for users to create, manage, and share blog content with a clean, responsive interface.

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
[![Appwrite](https://img.shields.io/badge/Appwrite-BaaS-F02E65?style=flat&logo=appwrite&logoColor=white)](https://appwrite.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)

## 🌟 Features

### User Authentication
- 🔐 Secure user registration and login
- 🔑 Email-based authentication
- 👤 User session management
- 🚪 Secure logout functionality

### Content Management
- ✍️ Create and publish blog posts
- ✏️ Edit existing posts
- 🗑️ Delete posts
- 📝 Rich text editor for content formatting
- 🖼️ Image upload and management
- 🏷️ Post categorization and tagging

### User Experience
- 📱 Fully responsive design
- 🎨 Modern, clean UI with Tailwind CSS
- 🔍 Browse all published posts
- 👁️ Read individual blog posts
- ⚡ Fast page loads with Vite
- 🎯 Intuitive navigation

### Security
- 🛡️ Protected routes for authenticated users
- 🔒 Secure data storage with Appwrite
- ✅ Form validation
- 🚫 Authorization checks for post operations

## 🛠️ Tech Stack

### Frontend
- **React** - UI library for building interactive interfaces
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **React Hook Form** - Form handling and validation
- **Tailwind CSS** - Utility-first CSS framework
- **TinyMCE** - Rich text editor

### Backend (BaaS)
- **Appwrite** - Backend server for authentication, database, and storage
  - Authentication API
  - Database API
  - Storage API (for images)

### Build Tool
- **Vite** - Next-generation frontend tooling

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v16 or higher)
- npm or yarn package manager
- An Appwrite account and project setup

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/subhajitsamanta2705-cmyk/Blog-Website-React-Appwrite.git
cd Blog-Website-React-Appwrite
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Appwrite

1. Create an account at [Appwrite](https://appwrite.io/)
2. Create a new project
3. Set up the following:
   - **Database**: Create a database and collection for blog posts
   - **Storage**: Create a bucket for image uploads
   - **Authentication**: Enable email/password authentication

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_APPWRITE_URL=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_BUCKET_ID=your_bucket_id
RICH_TEXT_EDITOR_API_KEY=your_rich_text_editor_api_key
```

### 5. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
Blog-Website-React-Appwrite/
├── public/
├── src/
│   ├── appwrite/
│   │   ├── auth.js          # Authentication service
│   │   ├── config.js        # Appwrite configuration
│   │   └── storage.js       # Storage service
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── PostCard.jsx
│   │   ├── PostForm.jsx
│   │   └── ...
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AllPosts.jsx
│   │   ├── AddPost.jsx
│   │   ├── EditPost.jsx
│   │   └── Post.jsx
│   ├── store/
│   │   ├── store.js
│   │   ├── authSlice.js
│   │   └── postSlice.js
│   ├── App.jsx
│   └── main.jsx
├── .env
├── .env.sample
├── package.json
└── README.md
```

## 🎯 Usage

### Creating a New Post
1. Sign up or log in to your account
2. Navigate to "Add Post" from the navigation menu
3. Fill in the post title, content, and upload a featured image
4. Click "Publish" to create your post

### Managing Posts
- **Edit**: Click the edit button on your post to modify content
- **Delete**: Use the delete button to remove posts
- **View**: Click on any post card to read the full article

### User Authentication
- New users can register with email and password
- Existing users can log in to access full features
- Logout option available in the navigation menu

## 🔑 Key Features Implementation

### Service Layer Architecture
The application uses a service layer pattern to abstract Appwrite functionality, making it easy to switch backend providers if needed.

### Protected Routes
Routes are protected using authentication checks, ensuring only logged-in users can create or edit posts.

### State Management
Redux Toolkit manages global state for:
- User authentication status
- Post data caching
- Loading states

### Form Validation
React Hook Form ensures proper validation for:
- User registration
- Login forms
- Post creation and editing

## 🚀 Deployment

### Build for Production

```bash
npm run build
# or
yarn build
```

The optimized production build will be in the `dist` folder.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [Netlify](https://app.netlify.com/)
3. Or use Netlify CLI: `netlify deploy --prod --dir=dist`

## 👤 Author

**Subhajit Samanta**

- GitHub: [@subhajitsamanta2705-cmyk](https://github.com/subhajitsamanta2705-cmyk)


## 🙏 Acknowledgments

- [React Documentation](https://react.dev/)
- [Appwrite Documentation](https://appwrite.io/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

---

⭐ If you found this project helpful, please give it a star!

