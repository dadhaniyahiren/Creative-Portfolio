import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { handleContactRequest } from "./server/mailer.js";

function contactApiPlugin() {
  const attachMiddleware = (middlewares) => {
    middlewares.use("/api/contact", async (req, res, next) => {
      if (req.method !== "POST") {
        next();
        return;
      }
      await handleContactRequest(req, res);
    });
  };

  return {
    name: "contact-api-middleware",
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), contactApiPlugin()],
});
