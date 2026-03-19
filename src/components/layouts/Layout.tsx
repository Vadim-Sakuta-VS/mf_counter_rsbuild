import { Header } from "./Header.tsx";
import { Outlet } from "react-router";

export const Layout = () => {
    return (
        <div>
            <Header />
            <div>
                <Outlet />
            </div>
        </div>
    );
}