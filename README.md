# 🌌 Dhruva Astronomy

A modern, responsive website for the Dhruva Astronomy Club - where space enthusiasts come together to explore and learn about our universe.

## ✨ Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Space-Themed UI**: Stunning starfield backgrounds and cosmic imagery
- **Interactive Components**: Smooth animations powered by Framer Motion
- **Multi-Page Navigation**: Home, Events, Podcast, and About sections
- **404 Error Handling**: Custom error page for non-existent routes
- **Modern Tech Stack**: Built with React 19, Vite, and Tailwind CSS

## 🚀 Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4.x
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Linting**: ESLint

## 📁 Project Structure

```
dhruva-astronomy/
├── public/                 # Static assets
│   ├── events/            # Event-related images
│   └── team/              # Team member images
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── home/         # Homepage-specific components
│   │   ├── Header.jsx    # Navigation header
│   │   └── Footer.jsx    # Site footer
│   ├── pages/            # Main page components
│   │   ├── Home.jsx      # Landing page
│   │   ├── About.jsx     # About the club
│   │   ├── Events.jsx    # Club events
│   │   ├── Podcast.jsx   # Astronomy podcasts
│   │   └── ErrorPage.jsx # 404 error page
│   ├── App.jsx           # Main app component with routing
│   └── main.jsx          # App entry point
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## 🛠️ Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd dhruva-astronomy
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

## 📜 Available Scripts

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code issues

## 🎯 Pages Overview

### 🏠 Home

- Hero section with cosmic imagery
- Recent events showcase
- Interactive carousel
- Exploration features

### 📅 Events

- Upcoming astronomy events
- Event registration
- Past event archives

### 🎧 Podcast

- Astronomy-related audio content
- Space exploration discussions
- Educational episodes

### 👥 About

- Club mission and vision
- Team member profiles
- Club history and achievements

## 🎨 Design System

- **Color Palette**: Deep space blues and whites
- **Typography**: Clean, modern fonts for readability
- **Backgrounds**: Starfield and cosmic imagery
- **Components**: Consistent spacing and hover effects

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🌟 Acknowledgments

- Built with passion for astronomy and space exploration
- Special thanks to the React and Vite communities
- Cosmic imagery and inspiration from NASA's public domain resources

---

_"The universe is not only stranger than we imagine, it is stranger than we can imagine." - J.B.S. Haldane_
