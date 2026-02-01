import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainActivity from "../Portfolio/MainActivity";
import AppRoutes from "./AppRoutes";
import AppStore from "../ProjectStore/AppStore";
import Error404 from "./Error404";

function AppNavigations() {
  const basename = import.meta.env.BASE_URL || "/";
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route index path={AppRoutes.HOME} element={<MainActivity />} />
        <Route path={AppRoutes.STORE.MainStore} element={<AppStore />} />
        <Route path={AppRoutes.STORE.SelectedProject} element={<AppStore />} />
        <Route path={"*"} element={<Error404 />} />
      </Routes>
    </BrowserRouter>
  );
}
export default AppNavigations;
