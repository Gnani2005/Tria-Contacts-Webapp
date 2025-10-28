# Website Link:- https://contactlist-5eqkno6xv-gnaneswara-rao-potnuru-s-projects.vercel.app/
# Contact List Webapp 📇

A modern, responsive Contact List application built with React, Vite, and Tailwind CSS.

## 🎯 Overview

This project is a fully functional single-page application (SPA) for managing contacts. It demonstrates modern React development practices, responsive design, and accessibility features.

## ✨ Features

- 📱 **Responsive Design**: Mobile-first approach with adaptive layouts
- 🔍 **Search**: Real-time search with debouncing
- ➕ **Add Contacts**: Form with validation
- ⭐ **Favorites**: Toggle favorite contacts
- 🎨 **Modern UI**: Clean design with smooth animations
- ♿ **Accessible**: WCAG compliant with keyboard navigation
- 🔔 **Notifications**: Toast notifications for user feedback

## 🚀 Quick Start

### Prerequisites

- Node.js 14+ and npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Tria-Contacts-Webapp
```

2. Navigate to the frontend directory:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🏗️ Project Structure

```
Tria-Contacts-Webapp/
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── api/             # Mock API
│   │   ├── data/            # Mock data
│   │   ├── hooks/           # Custom hooks
│   │   ├── utils/           # Utility functions
│   │   └── App.jsx          # Main app component
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── README.md
└── README.md
```

## 🎨 Design & Styling

- **Framework**: React 19 with Vite
- **Styling**: Tailwind CSS
- **Icons**: React Icons (Heroicons)
- **Colors**: 
  - Primary: #2563EB
  - Accent: #06B6D4
  - Success: #10B981
- **Typography**: Inter font family

## 📦 Build & Deploy

### Build for Production
```bash
cd frontend
npm run build
```

### Deploy to Vercel
```bash
cd frontend
vercel
```

### Deploy to Netlify
```bash
cd frontend
netlify deploy --prod
```

## 🧪 Testing

See the [frontend README](./frontend/README.md) for detailed testing instructions.

## 📝 Key Features Implemented

✅ Responsive grid layout (1/2/3 columns)
✅ Real-time search with debouncing
✅ Add contact with validation
✅ Toggle favorites
✅ Toast notifications
✅ Modal dialogs
✅ Loading states
✅ Empty states
✅ Hover animations
✅ Keyboard navigation
✅ Accessibility features

## 🎯 Assumptions & Limitations

1. Uses mock API (no backend)
2. No persistent storage (in-memory only)
3. Basic validation (email/phone regex)
4. No edit/delete functionality
5. No pagination

## 📄 License

MIT License

## 👤 Author

Built as a portfolio project demonstrating React best practices.

---

For detailed documentation, see the [frontend README](./frontend/README.md).
