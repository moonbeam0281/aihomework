import { Outlet } from "react-router-dom";
import Header from "./components/Header.jsx";
import "./App.css"

export default function RootLayout() {
  return (
    <div className="app">
      <Header />
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
