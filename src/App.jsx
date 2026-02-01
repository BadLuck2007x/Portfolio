import { ThemeProvider } from "./UI/Theme/ThemeContext";
import { Suspense, lazy } from "react";
import { PageWrapper } from "./UI/Components/Wrappers";
import WheelLoader from "./Network/WheelLoader";

const AppNavigations = lazy(() => import("./Navigations/AppNavigations"));

function App() {
  return (
    <ThemeProvider>
      <PageWrapper>
        <Suspense fallback={<WheelLoader />}>
          <AppNavigations />
        </Suspense>
      </PageWrapper>
    </ThemeProvider>
  );
}

export default App;
