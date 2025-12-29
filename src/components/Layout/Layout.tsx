import Header from "../Header/Header";
import { Outlet } from "react-router-dom";
import "./Layout.css";
const Layout = () => (
    <div>
        <Header />
        <main>
            <Outlet />
        </main>
    </div>
);

export default Layout;
