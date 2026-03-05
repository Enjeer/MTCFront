import React from "react"
import { Outlet, Link, useLocation } from "react-router-dom" // импортируем useLocation
import { logout } from "@/features/auth/authSlice";
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from "@/app/store";
import exitIcon from '@/assets/images/exit-icon.svg'

export default function MainLayout() {
    const dispatch = useDispatch();
    const {user} = useSelector((state: RootState) => state.auth);
    const location = useLocation(); // получаем текущий URL

    const logoutHandler = async () => {
        await dispatch(logout());
    }

    // функция для проверки совпадения URL
    const isActive = (path: string) => {
        return location.pathname === path;
    }

    return (
        <div className="app-container">
        <header className="app-header">
            <nav className="header__nav">
                <div className="app__navigation">
                    <Link 
                        to="/account"
                        className={isActive("/account") ? "active-link" : ""}
                    >
                        Account
                    </Link>
                    
                    <Link 
                        to="/"
                        className={isActive("/") ? "active-link" : ""}
                    >
                        Dashboard
                    </Link>
                    
                    <Link 
                        to="/projects"
                        className={isActive("/projects") ? "active-link" : ""}
                    >
                        Projects
                    </Link>
                </div>
            <button onClick={logoutHandler}><span>LogOut</span><img src={exitIcon} alt="Exit icon"/></button>
            </nav>
        </header>

        <aside className="app-sidebar">
            {/* Можно сюда добавить блоки навигации, recent docs, стандартные инструменты */}
            Sidebar
        </aside>

        <main className="app-content">
            {/* Outlet подставляет текущую страницу */}
            <Outlet />
        </main>
        </div>
    )
}