// Ahi check thase ke tame local ma cho ke live
export const BASE_URL = window.location.hostname === "localhost"
  ? "http://localhost:5000"  // Tamara local backend no port
  : "https://project-3-uq6t.onrender.com"; // Render ni link