# 🌟 Rahul | Full-Stack Developer & MERN Stack Specialist

Welcome to my professional developer portfolio and interactive resume website. This is a highly polished, responsive, and feature-rich web application built with **React**, **Vite**, and **Vanilla CSS** featuring state-of-the-art developer animations, custom interactive elements, and complete layout personalization controls.

---

## 🎨 Key Features

### 1. ⚙️ Theme Accent Customizer (Recruiter Panel)
- Allows visitors to change the overall primary accent colors of the portfolio on the fly.
- Selectable Presets:
  - **Electric Blue** (Default)
  - **Emerald Green**
  - **Cyberpunk Amber**
  - **Sunset Pink**
- Persistent layout settings stored in `localStorage` across page visits.

### 2. 💻 Interactive Developer Terminal Playground
- A fully functional developer command-line terminal styled like a vintage Unix shell.
- Interactive Commands:
  - `help` - View all available commands
  - `about` - Read more about Rahul's profile & background
  - `skills` - Display all languages, frameworks, and developer tools
  - `projects` - Summarize completed projects and codebases
  - `education` - View college degree details, CGPA, and certifications
  - `socials` - Output click-through links to LeetCode, GitHub, and LinkedIn
  - `clear` - Clear console history

### 3. 📊 DSA Stats & Live GitHub Metrics
- Dynamically visualizes LeetCode and GFG progress indicators.
- Embedded, responsive GitHub Stats cards displaying language ratios and code contributions, fully synchronized with the user's active custom theme.

### 4. 🗂️ Interactive Project Filters & Modals
- Clickable tags allow users to filter MERN stack projects dynamically.
- Detailed modal popup triggers for each project to review features, challenges faced, and specific solutions implemented.

### 5. 💀 Shimmer Loader Skeletons
- GPU-accelerated skeleton screen placeholder loading states to enhance perceived performance.
- Prevents layout shifts during image fetches.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 19, HTML5, Vanilla CSS3 (Custom Variables, CSS Gradients, Flexbox/Grid)
- **Icons**: React-Icons 5
- **Tooling**: Vite (HMR), ESLint 10
- **Deployment**: GitHub Actions (`deploy.yml` auto-deploys to GitHub Pages)
- **Contact Forms**: Formspree API integration

---

## 🚀 Quick Start & Local Development

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (version 18+ recommended) installed.

### 2. Installation
Clone this repository and navigate to the project directory:
```bash
git clone https://github.com/Rahul1721-07/Resume.git
cd Resume
```

Install dependencies:
```bash
npm install
```

### 3. Start Development Server
Launch the local hot-reload environment:
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser to view the application.

### 4. Production Build & Linting
Validate the codebase rules:
```bash
npm run lint
```

Compile the optimized static production files into the `./dist` folder:
```bash
npm run build
```

---

## 📦 Automated GitHub Pages Deployment
This repository is configured with a GitHub Actions workflow (`.github/workflows/deploy.yml`).
Whenever you push code changes to the `main` branch, the workflow will automatically:
1. Check out the repository.
2. Build the production React code.
3. Deploy the compiled assets directly to the `gh-pages` branch.
