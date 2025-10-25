import { Provider } from "react-redux";
import { store } from "./app/store";
import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./routes/AppRouter.jsx";
import { AuthProvider } from "./context/authProvider.jsx";
import { BrowserRouter } from "react-router-dom"; // 1. Import this
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>

    <BrowserRouter>
      {" "}
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
    </QueryClientProvider>
  </Provider>
);
