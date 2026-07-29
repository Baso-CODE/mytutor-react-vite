import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    chunkSizeWarningLimit: 500,

    rollupOptions: {
      output: {
        manualChunks: {
          // Framework utama
          "vendor-react": ["react", "react-dom", "react-router-dom"],

          // State management
          "vendor-redux": ["@reduxjs/toolkit", "react-redux"],

          // UI & komponen berat — load terpisah
          "vendor-swiper": ["swiper"],
          "vendor-sweetalert": ["sweetalert2"],
          "vendor-sidebar": ["react-pro-sidebar"],

          // Form & validasi
          "vendor-form": ["formik", "yup"],

          // Utility
          "vendor-utils": ["lodash-es", "date-fns", "js-cookie"],
        },
      },
    },
  },
});
