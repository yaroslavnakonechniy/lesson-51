import { Link, Outlet } from "react-router-dom"
import { Header } from "./header/Header";
import { Footer } from "./footer/Footer";
import styles from "./Layout.module.scss"

export const Layout = () => {
    return(
        <>
            <div className={styles.layout}>
                <Header />

                <main className={styles.content}>
                    <Link to="/useMemo">UseMemo</Link>
                    <Outlet />
                </main>

                <Footer />
            </div>
        </>
    )
}