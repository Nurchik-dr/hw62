import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Page from "./components/Pages/Pages";
import Admin from "./components/Admin/Admin";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Page />} />
        <Route path="admin" element={<Admin />} />
        <Route path=":pageName" element={<Page />} />
      </Route>
    </Routes>
  );
}