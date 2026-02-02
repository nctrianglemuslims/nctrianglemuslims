import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/site/Layout";
import { MasaajidPage } from "./pages/MasaajidPage";
import { HalalGroceryPage } from "./pages/HalalGroceryPage";
import { HealthcarePage } from "./pages/HealthProvidersPage";
import { HomePage } from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import AddEventPage from "./pages/AddEventPage";
import ContactPage from "./pages/ContactPage";
import EventsPage from "./pages/EventsPage";
import { EventsStoreProvider } from "./stores/eventsStore";
import { MasaajidStoreProvider } from "./stores/masaajidStore";
import { GroceryStoreProvider } from "./stores/groceryStore";
import { HealthcareProviderProvider } from "./stores/healthcareProvidersStore";
import { ScrollToTop } from "./components/custom/ScrollToTop";
import { ROUTES } from "./constants/routes";

// URLs for data sources
const EVENTS_URL =
  // 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSvMPdG_6_5sv9wPsQyvAdrcy0aNKnuvA-SR1C0q9K1jz_nQxkaQWFX0RBSB7eZmEZbFdABE9i-z9gH/pub?gid=25891872&single=true&output=csv'
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRRLfgooQ_mjspJLBGAnexTkhk1TzfEEaZCXDwbPIzjhUrgx53TKKdN3Xxe9wjJ0bbPmxpTjYx1udpC/pub?gid=125079037&single=true&output=csv";
const MASAAJID_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTh9gcevK0XJcRFdcDBqRqjzy7NLYCj7c1qDLPJ0SD16IFj313k47Q7YFhgQdlIJ9ZsEY-7zzifC96r/pub?gid=837021830&single=true&output=csv";
const GROCERY_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTh9gcevK0XJcRFdcDBqRqjzy7NLYCj7c1qDLPJ0SD16IFj313k47Q7YFhgQdlIJ9ZsEY-7zzifC96r/pub?gid=905566608&single=true&output=csv";
const HEALTHCARE_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTh9gcevK0XJcRFdcDBqRqjzy7NLYCj7c1qDLPJ0SD16IFj313k47Q7YFhgQdlIJ9ZsEY-7zzifC96r/pub?gid=103065321&single=true&output=csv";

function App() {
  return (
    <Router>
      {/* Scroll to top on route change */}
      <ScrollToTop />
      <EventsStoreProvider url={EVENTS_URL}>
        <MasaajidStoreProvider url={MASAAJID_URL}>
          <GroceryStoreProvider url={GROCERY_URL}>
            <HealthcareProviderProvider url={HEALTHCARE_URL}>
              {/* Routes */}
              <Routes>
                <Route path={ROUTES.HOME} element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path={ROUTES.EVENTS} element={<EventsPage />} />
                  {/* <Route path={ROUTES.ADD_EVENT} element={<AddEventPage />} /> */}
                  <Route path={ROUTES.MASAAJID} element={<MasaajidPage />} />
                  <Route
                    path={ROUTES.HALAL_GROCERY}
                    element={<HalalGroceryPage />}
                  />
                  <Route
                    path={ROUTES.HEALTHCARE_PROVIDERS}
                    element={<HealthcarePage />}
                  />
                  <Route path={ROUTES.CONTACT} element={<ContactPage />} />
                  <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
                </Route>
              </Routes>
            </HealthcareProviderProvider>
          </GroceryStoreProvider>
        </MasaajidStoreProvider>
      </EventsStoreProvider>
    </Router>
  );
}

export default App;
