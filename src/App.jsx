import HomePage from "./pages/HomePage.jsx";
import { SolutionsProvider } from "./providers/SolutionsProvider.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import RequestPage from "./pages/RequestPage.jsx";

function App() {
  if (window.location.pathname.replace(/\/+$/, "") === "/request") {
    return <RequestPage />;
  }

  return (
    <SolutionsProvider>
      <>
        <SiteHeader />
        <HomePage />
        <SiteFooter />
      </>
    </SolutionsProvider>
  );
}

export default App;
