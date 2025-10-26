# Contact List App 📇

A clean, responsive single-page Contact List application built with React and Tailwind CSS.

## 🎯 Features

- **View Contacts**: Display contacts in a responsive grid layout
- **Search**: Real-time search by name or email with debouncing
- **Add Contact**: Modal form with validation
- **Favorites**: Toggle favorite contacts (star icon)
- **Responsive Design**: Mobile-first approach with breakpoints
- **Animations**: Smooth hover effects and transitions
- **Accessibility**: ARIA labels, keyboard navigation, semantic HTML
- **Toast Notifications**: Success/error feedback

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Build & Deploy

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

1. Install Vercel CLI (if not already installed):
```bash
npm i -g vercel
```

2. Deploy from the frontend directory:
```bash
vercel
```

3. Follow the prompts to complete deployment

### Deploy to Netlify

1. Install Netlify CLI (if not already installed):
```bash
npm i -g netlify-cli
```

2. Deploy:
```bash
netlify deploy --prod
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── AddContactForm.jsx    # Modal for adding contacts
│   │   ├── ContactCard.jsx        # Individual contact card
│   │   ├── ContactList.jsx        # Grid of contact cards
│   │   ├── SearchBar.jsx          # Search input component
│   │   └── Toast.jsx              # Toast notifications
│   ├── api/
│   │   └── mockApi.js             # Mock API for CRUD operations
│   ├── data/
│   │   └── contacts.js            # Initial mock data
│   ├── hooks/
│   │   └── useDebounce.js         # Custom debounce hook
│   ├── utils/
│   │   └── validation.js          # Validation functions
│   ├── App.jsx                    # Main app component
│   ├── index.css                  # Global styles
│   └── main.jsx                   # Entry point
├── public/
├── index.html
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Design Choices

### Color Scheme
- **Primary**: #2563EB (Blue)
- **Accent**: #06B6D4 (Cyan)
- **Success**: #10B981 (Green)
- **Background**: #F3F4F6 (Light Gray)
- **Card**: #FFFFFF (White)

### Typography
- **Font**: Inter (system-ui fallback)
- **Headings**: 28-32px (H1), 20-24px (H2)
- **Body**: 14-16px

### Layout
- **Max-width**: 900px (7xl in Tailwind)
- **Grid**: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- **Spacing**: Consistent padding and margins following Tailwind scale

### Components
- **Avatars**: Initials with gradient backgrounds (deterministic based on name)
- **Cards**: Hover effect with slight lift and shadow increase
- **Modal**: Fixed overlay with slide-up animation
- **Search**: Debounced input with clear button
- **Floating Button**: Visible on mobile only, fixed bottom-right

## 📝 Key Assumptions

1. **Mock API**: Uses client-side mock API (`src/api/mockApi.js`) that simulates network delays
2. **Data Persistence**: Contacts are stored in memory during the session (refresh resets to initial data)
3. **Email/Phone Validation**: Basic regex validation (email format, phone numeric)
4. **Favorites**: Server-side toggle (simulated via mock API)
5. **No Pagination**: All contacts loaded at once
6. **Responsive Breakpoints**: Mobile-first with md (768px) and lg (1024px) breakpoints

## ♿ Accessibility Features

- Semantic HTML elements (`<header>`, `<main>`, `<button>`, etc.)
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators on all interactive elements
- Form labels associated with inputs
- Color contrast meets WCAG AA standards

## 🧪 Manual Testing Checklist

- [x] Search filters contacts by name (case-insensitive)
- [x] Search filters contacts by email
- [x] Add contact with valid inputs
- [x] Add contact with invalid inputs (shows error)
- [x] Toggle favorite persists
- [x] Responsive grid: 1/2/3 columns
- [x] Mobile floating action button works
- [x] Modal opens/closes properly
- [x] Toast notifications appear and auto-dismiss

## 🚧 Known Limitations

1. **No persistent storage**: Contacts reset on page refresh
2. **No backend API**: Uses mock API only
3. **No edit/delete**: Can only add contacts and toggle favorites
4. **No pagination**: All contacts loaded at once (may be slow with many contacts)
5. **No CSV import/export**: Manual entry only
6. **No dark mode**: Light theme only

## 🔮 Future Improvements

- [ ] LocalStorage persistence for contacts
- [ ] Edit contact functionality
- [ ] Delete contact with confirmation
- [ ] Contact detail view
- [ ] CSV import/export
- [ ] Sort controls (A→Z, recently added)
- [ ] Pagination or virtual scrolling
- [ ] Dark mode toggle
- [ ] Unit tests with Jest + React Testing Library
- [ ] End-to-end tests with Cypress
- [ ] Backend API integration
- [ ] Image upload for contact avatars

## 📄 License

MIT License - feel free to use this project for learning or as a template.

## 👤 Author

Created as a portfolio project demonstrating React best practices, responsive design, and modern UI/UX patterns.

---

**Built with ❤️ using React, Tailwind CSS, and Vite**
