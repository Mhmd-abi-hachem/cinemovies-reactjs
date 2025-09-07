<h2 align="center">CineMovies</h2>

<div align="center">
<img src="./public/mockup.jpg" alt="CineMovies Project image on a macbook device" style="max-width: 100%" />
</div>

<div align="center">
A modern web application for exploring the latest and most popular movies and TV shows built with React. This project demonstrates core frontend React concepts and API consumption skills, advanced state management, error handling and optimized performance through code splitting and lazy loading.
</div>

<span id="live-demo"></span>

## 🚀 Live Demo

[https://cinemovies-app.vercel.app](https://cinemovies-app.vercel.app)

### Table Of Contents

1. [Live Demo 🚀](#live-demo)
2. [Features 🎯🎯](#core-features)
3. [Technologies Used ⚙](#technologies-used)
4. [Installation](#installation)

---

<span id="features"></span>

## Features 🎯🎯

👉 **Raw API Consumption**: Implemented robust API fetching (TMDB official API) using React's useEffect hook with dedicated error handling. This project deliberately avoids third-party data fetching libraries like TanStack Query to highlight a deep understanding of asynchronous data management, loading states, and error handling in a standard React environment.

👉 **Lazy Loading and Code Splitting**: Utilizes React.lazy() and Suspense for page-level code splitting, ensuring that pages are only loaded when they are needed. This significantly improves the initial load time and overall performance of the application.

👉 **Global State Management and Custom Hooks**: Leverages the Context API, along with custom hooks, to manage and share application state globally, avoiding prop drilling and keeping components clean. Also a custom hook is used within the context to consume it directly, centralizing logic for multiple components.

👉 **Error Boundaries**: Implemented React Error Boundaries to gracefully handle and display errors that occur within the application's UI, preventing the entire page from crashing and providing a better user experience.

👉 **Advanced Folder Structure**: The project follows a clean and scalable architecture, organizing code by function. This structure separates concerns, making the codebase easier to manage and extend.

👉 **Secure Environment Variables**: API keys are securely managed using a .env file, ensuring sensitive credentials are not exposed in the public codebase during deployment.

👉 **Responsive Design**: Provides a seamless user experience across all devices, from mobile phones to desktops.

---

<span id="technologies-used"></span>

### Technologies Used ⚙

- React.js

- React Router

- TMDB Official API

- Tailwind CSS

---

<span id="installation"></span>

### **Installation**

1. Clone the repository:

```bash
git clone https://github.com/Mhmd-abi-hachem/cinemovies-reactjs.git
```

2. Install the project dependencies using npm:

```bash
npm install
```

3. **Set Up Environment Variables**

Create a new file named `.env` in the root of your project and add the following content:

```env
VITE_TMDB_API_KEY=your-api-key
```

Replace the placeholder values with your actual api credentials.

4. Run the project

```bash
npm run dev
```
