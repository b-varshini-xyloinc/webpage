import HomePage from "./pages/HomePage.jsx";
import { SolutionsProvider } from "./providers/SolutionsProvider.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import RequestPage from "./pages/RequestPage.jsx";
import AdvancedBackground from "./components/common/AdvancedBackground.jsx";

function App() {
    const isRequestPage =
        window.location.pathname.replace(/\/+$/, "") === "/request";

    return (
        <div className="app-shell">
            <AdvancedBackground />

            <SolutionsProvider>
                {isRequestPage ? (
                    <>
                        <RequestPage />
                        <SiteFooter homePath="/" />
                    </>
                ) : (
                    <HomePage />
                )}
            </SolutionsProvider>
        </div>
    );
}

export default App;