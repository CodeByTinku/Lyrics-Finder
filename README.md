# 🎵 Lyrics Finder

A sleek, modern, and responsive web application to find lyrics for your favorite songs instantly. Built with React, Tailwind CSS, and Framer Motion for a premium user experience.

![Lyrics Finder](https://img.shields.io/badge/React-19.0-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38bdf8) ![Vite](https://img.shields.io/badge/Vite-7.3-646cff) ![Framer%20Motion](https://img.shields.io/badge/Framer--Motion-12.0-ff0055)

## ✨ Features

- **🔍 Instant Search**: Quickly find lyrics by entering the Artist name and Song title.
- **✨ Glassmorphism UI**: Beautifully designed interface with backdrop blur effects and a vibrant gradient background.
- **🎬 Smooth Animations**: Powered by Framer Motion for elegant transitions, loading states, and entry animations.
- **📱 Fully Responsive**: Optimized for all screen sizes, from mobile phones to large desktops.
- **⏳ Real-time Loading**: Interactive loading spinner while fetching data from the API.
- **❌ Error Handling**: Clear feedback for missing fields or when lyrics cannot be found.
- **🔄 Reset Functionality**: Easily clear search results and input fields to start a new search.

## 🚀 Technologies Used

- **React 19**: Utilizing the latest React features for efficient UI rendering.
- **Vite**: Next-generation frontend tooling for blazing fast development.
- **Tailwind CSS v4**: Utility-first CSS framework for modern and rapid styling.
- **Framer Motion**: A powerful library for creating production-ready animations.
- **Lyrics.ovh API**: A free API used to fetch song lyrics.

## 📁 Project Structure

```text
lyrics-finder/
├── src/
│   ├── App.jsx          # Main application component with search logic
│   ├── main.jsx         # Application entry point
│   ├── App.css          # Custom styles (if any)
│   └── index.css        # Tailwind CSS imports
├── public/              # Static assets
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
├── vite.config.js       # Vite configuration
└── package.json         # Project dependencies and scripts
```

## 🛠️ Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd lyrics-finder
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Running the App**:
   Start the development server:
   ```bash
   npm run dev
   ```
   Open your browser and visit `http://localhost:5173`.

4. **Building for Production**:
   ```bash
   npm run build
   ```

## 📝 Usage

1. Enter the **Artist Name** in the first field (e.g., *Coldplay*).
2. Enter the **Song Name** in the second field (e.g., *Yellow*).
3. Click on the **Search Lyrics** button.
4. View the fetched lyrics in the beautiful scrollable container below.
5. Use the **Reset** button to clear the data.

---

**Made with ❤️ using React & Tailwind CSS**
