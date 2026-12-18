import HomePage from "./pages/HomePage.jsx";
import { SolutionsProvider } from "./providers/SolutionsProvider.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import RequestPage from "./pages/RequestPage.jsx";

function App() {
  const isRequestPage = window.location.pathname.replace(/\/+$/, "") === "/request";

  return (
    <SolutionsProvider>
      {isRequestPage ? <RequestPage /> : <><SiteHeader /><HomePage /></>}
      <SiteFooter homePath={isRequestPage ? "/" : ""} />
    </SolutionsProvider>
  );
}

export default App;
