import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { router } from "./routes";

const queryClient = new QueryClient();

const app = (
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
);

const slot = document.getElementById("root")!;

if (import.meta.hot) {
  const root = (import.meta.hot.data.root ??= createRoot(slot));
  root.render(app);
} else {
  createRoot(slot).render(app);
}
