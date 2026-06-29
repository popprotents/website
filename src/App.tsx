import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import { QuoteModalProvider } from "./context/QuoteModalContext";
import QuoteModal from "./components/feature/QuoteModal";
import ScrollToTop from "./components/feature/ScrollToTop";

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <QuoteModalProvider>
        <BrowserRouter basename={__BASE_PATH__}>
          <ScrollToTop />
          <AppRoutes />
        </BrowserRouter>
        <QuoteModal />
      </QuoteModalProvider>
    </I18nextProvider>
  );
}

export default App;
