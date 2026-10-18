# 🤝 Contributing to CineVerse

First off, thank you for considering contributing to **CineVerse**! Whether you're reporting bugs, improving documentation, designing new UI elements, or submitting code, your contributions are deeply appreciated.

---

## 🛠️ Code of Conduct
Please ensure a respectful and inclusive environment for everyone:
- Be respectful, constructive, and kind in all discussions and pull requests.
- Provide clear context when asking questions or reporting issues.
- Focus on what is best for the community and users.

---

## 🚀 Getting Started

1. **Fork the Repository:**
   Click the "Fork" button at the top right of [Aman-00007/Movie-Ticket-web-app](https://github.com/Aman-00007/Movie-Ticket-web-app).

2. **Clone your fork locally:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Movie-Ticket-web-app.git
   cd Movie-Ticket-web-app
   ```

3. **Install Dependencies:**
   ```bash
   # Using root helper
   npm run install:all

   # Or install individually
   cd backend && npm install
   cd ../frontend && npm install
   ```

4. **Setup Environment:**
   - Copy `backend/.env.example` to `backend/.env` and update your PostgreSQL credentials.
   - Copy `frontend/.env.example` to `frontend/.env` (optional).

5. **Create a Feature Branch:**
   ```bash
   git checkout -b feat/your-feature-name
   ```

---

## 💻 Development Workflow

- **Backend:**
  ```bash
  cd backend
  npm run dev
  ```
  Runs at `http://localhost:5000` with hot-reload via nodemon.

- **Frontend:**
  ```bash
  cd frontend
  npm run dev
  ```
  Runs Vite dev server at `http://localhost:5173` with fast HMR.

- **Frontend Production Build Verification:**
  Always verify that the Vite bundle compiles cleanly before opening a PR:
  ```bash
  npm run build:frontend
  ```

---

## 📝 Commit Conventions

We recommend standard [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` A new feature or capability
- `fix:` A bug fix
- `docs:` Documentation improvements
- `style:` Formatting, UI styles, CSS tweaks
- `refactor:` Code adjustments without modifying external behavior
- `perf:` Performance optimizations
- `chore:` Build scripts, package updates, dev tools

---

## 📬 Submitting a Pull Request

1. Ensure all code compiles cleanly and there are no lint or runtime console errors.
2. Push your branch to GitHub:
   ```bash
   git push origin feat/your-feature-name
   ```
3. Open a Pull Request against the `main` branch of `Aman-00007/Movie-Ticket-web-app`.
4. Fill out the PR template describing your changes and attach screenshots if applicable.
