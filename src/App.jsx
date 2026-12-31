import HomePage from "./pages/HomePage.jsx";
import RequestPage from "./pages/RequestPage.jsx";
import { SolutionsProvider } from "./providers/SolutionsProvider.jsx";

function App() {
    const isRequestPage =
        window.location.pathname.replace(/\/+$/, "") === "/request";

    return (
        <div className="app-shell">
            <SolutionsProvider>
                {isRequestPage ? (
                    <RequestPage />
                ) : (
                    <HomePage />
                )}
            </SolutionsProvider>
        </div>
    );
}

export default App;