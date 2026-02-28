# VYBE — Pre-Launch Website

> **Dress Your Reality** — AI-powered fashion: virtual try-on, fit intelligence, and digital wardrobe.

---

## Project Overview

VYBE is a Gen Z fashion technology startup building an AI-powered platform that lets users:
- **Try on any outfit** from any website using AI
- **Get fit intelligence** with personalized size and style analysis
- **Build a digital wardrobe** with AI outfit generation

This repo contains the pre-launch website that showcases the product vision and collects early access signups.

---

## Tech Stack

| Layer      | Technology                                    |
|------------|-----------------------------------------------|
| Frontend   | HTML5, CSS3 (modular), Vanilla JS (ES6 modules) |
| Animations | GSAP 3.12 + ScrollTrigger (CDN)               |
| Backend    | Node.js 18+, Express.js 4.18                  |
| Database   | MongoDB Atlas (Mongoose 7.6)                   |
| Hosting    | Vercel (frontend), Railway/Render (backend)    |
| CI/CD      | GitHub Actions                                 |

---

## Getting Started

### Prerequisites

- [Node.js 18+](https://nodejs.org/) installed
- [MongoDB Atlas](https://www.mongodb.com/atlas) free tier account
- [Git](https://git-scm.com/) installed

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/vybe.git
   cd vybe
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your MongoDB Atlas connection string:
   ```
   PORT=3000
   MONGODB_URI=mongodb+srv://your-user:your-pass@cluster.mongodb.net/vybe
   FRONTEND_URL=http://localhost:3000
   NODE_ENV=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## Project Structure

```
vybe/
├── frontend/                 # Static frontend files
│   ├── index.html            # Main HTML entry
│   ├── assets/               # Images, fonts, Lottie animations
│   ├── css/                  # Modular CSS files
│   │   ├── reset.css         # CSS reset
│   │   ├── variables.css     # Design tokens + Google Fonts import
│   │   ├── typography.css    # Font classes
│   │   ├── layout.css        # Grid and flex utilities
│   │   ├── components.css    # Shared UI components
│   │   ├── animations.css    # All keyframes
│   │   ├── sections/         # Section-specific styles
│   │   └── responsive.css    # Breakpoint overrides
│   └── js/                   # ES6 module JS
│       ├── main.js           # Entry point — imports all modules
│       ├── cursor.js         # Custom cursor with LERP ring
│       ├── gsap-init.js      # GSAP ScrollTrigger setup
│       ├── sections/         # Section-specific JS
│       ├── interactions/     # Form and poll handlers
│       └── utils/            # API wrapper and validators
│
├── backend/                  # Express.js API server
│   ├── server.js             # Main server entry
│   ├── config/database.js    # MongoDB connection
│   ├── models/               # Mongoose schemas
│   ├── controllers/          # Route handlers
│   ├── routes/               # Express routes
│   ├── middleware/            # CORS, rate limiter, validator
│   ├── .env.example          # Environment template
│   └── package.json          # Node dependencies
│
├── .gitignore
├── .github/workflows/        # CI/CD
└── README.md                 # This file
```

---

## Environment Variables

| Variable         | Description                          | Required |
|------------------|--------------------------------------|----------|
| `PORT`           | Server port (default: 3000)         | No       |
| `MONGODB_URI`    | MongoDB Atlas connection string     | Yes      |
| `FRONTEND_URL`   | Frontend URL for CORS               | No       |
| `NODE_ENV`       | Environment (development/production)| No       |
| `MAILCHIMP_API_KEY` | Mailchimp API key (optional)     | No       |
| `MAILCHIMP_LIST_ID` | Mailchimp list ID (optional)     | No       |

---

## API Endpoints

| Method | Endpoint             | Description              |
|--------|----------------------|--------------------------|
| POST   | `/api/waitlist`      | Add email to waitlist    |
| GET    | `/api/waitlist/count`| Get total signup count   |
| POST   | `/api/poll`          | Submit a poll vote       |
| GET    | `/api/poll/results`  | Get aggregated results   |
| POST   | `/api/feedback`      | Submit user feedback     |
| GET    | `/api/health`        | Server health check      |

---

## Deployment

### Frontend (Vercel)

1. Connect your GitHub repo to [Vercel](https://vercel.com)
2. Set the root directory to `frontend`
3. Deploy — Vercel auto-builds on push to `main`

### Backend (Railway)

1. Connect your GitHub repo to [Railway](https://railway.app)
2. Set the root directory to `backend`
3. Add environment variables in the Railway dashboard
4. Railway auto-deploys on push to `main`

---

## Version Control Workflow

### Creating a new branch
```bash
git checkout -b feature/section-name
```

### Committing changes
```bash
git add .
git commit -m "feat(hero): add frosted glass VYBE letters"
```

**Commit message format:** `type(scope): description`

Types: `feat`, `fix`, `style`, `refactor`, `docs`, `chore`

### Pushing and creating a Pull Request
```bash
git push origin feature/section-name
```

Then open a Pull Request on GitHub from your branch to `main`.

### Branch naming convention
- `feature/section-name` — new features
- `fix/issue-description` — bug fixes
- `style/component-name` — visual changes
- `docs/topic` — documentation updates

---

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

© 2025 VYBE. All rights reserved.
