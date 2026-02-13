# 💕 Valentine's Day Web App

A fully functional, mobile-first, responsive Valentine's Day web application built with **Vanilla HTML5, CSS3, and JavaScript**—no frameworks.

![Valentine's Day App](https://img.shields.io/badge/Sevgililer%20Günü-Love%20Letter-pink)

## ✨ Features

- **Stage 1 – The Heart & The Cloud**: Bordeaux heart with canvas cloud animation
- **Stage 2 – The Choice**: Interactive heart-shaped buttons (only "evren kadar" proceeds)
- **Stage 3 – The Universe**: Full-screen falling teddy bears 🧸 and hearts ❤️
- **Stage 4 – The Digital Letter**: Typewriter-effect letter with background music

## 🛠️ Tech Stack

- HTML5 (Semantic structure)
- CSS3 (Variables, Flexbox, Grid, Animations)
- Vanilla JavaScript (Modular, RequestAnimationFrame, State management)
- Google Fonts (Dancing Script, Montserrat)
- YouTube IFrame API for music

## 🚀 Getting Started

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/project-valentine.git
   cd project-valentine
   ```

2. Open `index.html` in a browser, or use a local server:
   ```bash
   # Python 3
   python -m http.server 8000

   # Node.js (npx)
   npx serve .

   # VS Code Live Server extension
   ```

3. Visit `http://localhost:8000` (or the port you used)

### GitHub Publishing

1. Initialize git (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Valentine's Day app"
   ```

2. Create a new repository on [GitHub](https://github.com/new), then push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/project-valentine.git
   git branch -M main
   git push -u origin main
   ```

### GitHub Pages Deployment

1. Push the project to your GitHub repository (see above)
2. Go to **Settings → Pages**
3. Under **Source**, select **Deploy from a branch**
4. Choose the `main` branch and `/ (root)` folder
5. Save and wait for the deployment

Your site will be live at: `https://YOUR_USERNAME.github.io/project-valentine/`

## 📁 Project Structure

```
project-valentine/
├── index.html    # Semantic HTML structure
├── style.css     # Modern CSS, variables, animations
├── script.js     # Modular JS, state management
├── README.md     # This file
└── .gitignore
```

## 📱 Responsive Design

- Mobile-first approach
- Uses `rem` and `em` for typography and spacing
- Flexbox and Grid for layout
- Breakpoints: 36em, 48em

## 🎨 Design

- **Background**: `rgb(251, 155, 143)` (soft pink)
- **Heart color**: Bordeaux `#800020`
- **Fonts**: Dancing Script (display), Montserrat (body)

## 📄 License

MIT License – feel free to use and modify for your own Valentine's projects.

---

Made with ❤️ for Rabia
