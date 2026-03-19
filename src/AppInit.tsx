import { Navigate, Route, Routes, useLocation } from "react-router";
import { StartPage } from "./pages/StartPage.tsx";
import { CounterPage } from "./pages/CounterPage.tsx";
import { Layout } from "./components/layouts/Layout.tsx";

export default function AppInit()  {
    const location = useLocation();
    console.log(location);

    return <div style={{maxWidth: 600, backgroundColor: 'orange'}}>
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<StartPage />} />
                <Route path='/process' element={<CounterPage />} />
                <Route path='*' element={<Navigate to="/404" replace />} />
            </Route>
        </Routes>
    </div>
}