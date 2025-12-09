# Edu-Quest

Edu-Quest is an interactive educational platform built with React, Vite, and Express. It features a gamified learning experience with quizzes, videos, and progress tracking.

## 🚀 Features

- **Interactive Learning**: Watch educational videos and take quizzes.
- **Gamification**: Earn points and badges.
- **Role-Based Access**: Specialized views for Students, Parents, and Moderators.
- **Responsive Design**: Works seamlessly on desktop and mobile.

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Vite
- **Backend**: Express, Drizzle ORM (PostgreSQL)
- **State Management**: React Query
- **Routing**: wouter

## 📦 Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone https://github.com/ibrezm1/Replit-eduquest.git
    cd Replit-eduquest
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run Locally (Development)**
    ```bash
    npm run dev
    ```
    This starts both the frontend and backend in development mode.
    - Frontend: http://localhost:5000 (proxied)

## 🌐 Deployment

### GitHub Pages (Frontend Only)

This project is configured to deploy the **Frontend** to GitHub Pages.

1.  **Build and Deploy**
    ```bash
    npm run deploy
    ```
    This script builds the frontend (`npm run build`) and pushes the `dist/public` folder to the `gh-pages` branch.

2.  **Access**
    The site will be available at: https://ibrezm1.github.io/Replit-eduquest/

> **Note**: Since GitHub Pages is a static host, the Express backend features (API routes, database connections) will **not** function on the deployed site. You need a separate backend host (like Render, Railway, or Vercel) for full functionality.

## 📁 Project Structure

- `client/`: React frontend code
- `server/`: Express backend code
- `shared/`: Shared types and schemas
- `dist/`: Build output directory

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
