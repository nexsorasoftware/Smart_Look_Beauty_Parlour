# Smartlook Beauty Parlour

Welcome to the **Smartlook Beauty Parlour** web application! This project is a modern, responsive website built with React for a beauty parlour, featuring service details, a gallery, testimonials, and contact information.

## 🚀 Technologies Used

This project is built using modern web development tools and libraries:

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Routing:** [React Router v7](https://reactrouter.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Carousels/Sliders:** [Swiper](https://swiperjs.com/)
- **Icons:** [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Linting:** [ESLint](https://eslint.org/)

## 📁 Project Structure

```text
smartlook/
├── public/               # Public static assets
├── src/
│   ├── assets/           # Images, fonts, and other local assets
│   ├── components/       # Reusable React components
│   │   ├── features/     # Feature-specific components (e.g., TestimonialCard, GalleryItem)
│   │   └── layout/       # Layout components (e.g., Navbar, Footer)
│   ├── data/             # Mock data / static content (e.g., services.js, testimonials.js)
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Page components (e.g., Home, Gallery)
│   ├── styles/           # Global styles and Tailwind configuration
│   ├── utils/            # Helper/utility functions
│   ├── App.jsx           # Main application component and routing setup
│   └── main.jsx          # Entry point of the React application
├── .eslintrc.cjs         # ESLint configuration
├── index.html            # Main HTML file
├── package.json          # Project dependencies and scripts
├── postcss.config.js     # PostCSS configuration for Tailwind CSS
├── tailwind.config.js    # Tailwind CSS configuration
└── vite.config.js        # Vite configuration
```

## 🛠️ Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine (version 18+ is recommended).

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd smartlook
   ```

2. **Install the dependencies:**
   ```bash
   npm install
   ```

### Running the App

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000` (or another port if 3000 is occupied). The app supports Hot Module Replacement (HMR) for a fast development experience.

### Building for Production

To create a production-ready build, run:

```bash
npm run build
```

The optimized files will be generated in the `dist` directory, ready to be deployed to your hosting provider.

To preview the production build locally:

```bash
npm run preview
```

## 💅 Styling and Design

- The project uses **Tailwind CSS** for rapid and consistent UI development.
- **Framer Motion** is integrated to provide smooth page transitions and micro-interactions, enhancing the premium feel of the website.
- The UI is designed to be fully **responsive**, ensuring a seamless experience across desktop, tablet, and mobile devices.

## 📄 License

This project is proprietary and confidential. All rights reserved.
