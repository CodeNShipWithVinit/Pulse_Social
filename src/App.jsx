import { NavigationProvider, useNavigation, PAGES } from "./context";
import { LandingPage, SearchPage } from "./pages";
import "./styles/globals.css";

/**
 * AppRouter
 * Reads the current page from NavigationContext and renders the matching page.
 * Must be a child of NavigationProvider.
 */
function AppRouter() {
  const { page } = useNavigation();
  return page === PAGES.LANDING ? <LandingPage /> : <SearchPage />;
}

/**
 * App — root component.
 * Wraps the entire tree in NavigationProvider so all components
 * can consume routing state via useNavigation().
 */
export default function App() {
  return (
    <NavigationProvider>
      <AppRouter />
    </NavigationProvider>
  );
}
