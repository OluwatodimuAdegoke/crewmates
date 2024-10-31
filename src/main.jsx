import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./routes/Layout";
import CreateCrew from "./routes/CreateCrew.jsx";
import Gallery from "./routes/Gallery.jsx";
import Cards from "./routes/Cards.jsx";
import EditCrew from "./routes/EditCrew.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index={true} element={<App />} />
        <Route index={false} path="/create" element={<CreateCrew />} />
        <Route index={false} path="/gallery" element={<Gallery />} />
        <Route index={false} path="/cards/:id" element={<Cards />} />
        <Route index={false} path="/edit/:id" element={<EditCrew />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
