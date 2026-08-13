import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";

// BASE_PATH lets the same build target a root domain (Vercel/Netlify -> "/")
// or a GitHub Pages project site (-> "/<repo-name>/").
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    target: "es2020",
    chunkSizeWarningLimit: 1400,
    rollupOptions: {
      output: {
        // Keep the heavy 3D runtime out of the initial bundle so the page
        // paints before three.js finishes downloading.
        manualChunks: {
          three: ["three", "@react-three/fiber", "@react-three/drei"],
          motion: ["framer-motion"]
        }
      }
    }
  }
});
