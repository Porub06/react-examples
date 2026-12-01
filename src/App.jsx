import { BrowserRouter, NavLink, Route, Routes, useParams } from "react-router-dom";
import UseMemoExample from "./COMPONENTS/useMemoExample.jsx";
import "./App.css";

function Home() {
    return <main>HOME</main>;
}
function Customer() {
    const { name } = useParams();
    return <h1>Hello, {name}</h1>;
}

function App() {
    return (
        <BrowserRouter>
            <nav className="navbar bg-body-tertiary border-bottom">
                <div className="container-fluid">
                    <NavLink className="navbar-brand" to="/">
                        React examples
                    </NavLink>
                    <div className="navbar-nav flex-row gap-3">
                        <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/" end>
                            Home
                        </NavLink>
                        <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/useMemo">
                            UseMemo
                        </NavLink>
                        <NavLink
                            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                            to="/customer/Anyad"
                        >
                            useParams
                        </NavLink>
                    </div>
                </div>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/useMemo" element={<UseMemoExample />} />
                <Route path="/customer/:name" element={<Customer />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
