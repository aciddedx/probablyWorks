import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [
        // react() より先に書く。src/routes を見て routeTree.gen.ts を自動で作ってくれる
        tanstackRouter({ target: "react", autoCodeSplitting: true }),
        react(),
    ],
});
