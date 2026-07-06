import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// No StrictMode: double-mounting fights GSAP pin/ScrollTrigger bookkeeping.
createRoot(document.getElementById("root")).render(<App />);
