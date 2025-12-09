// router.js
import { createBrowserRouter } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import HomePage from "./pages/HomePage";
import NewPageAll from "./components/NewPageAll";
import ActivityPageAll from "./components/ActivityPageAll";
import PersonnelTable from "./components/PersonnelTable";
import HistoryHospital from "./components/HistoryHospital";
import StructureHos from "./components/StructureHos";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <WelcomePage />,
    },
    {
      path: "/HomePage",
      element: <HomePage />,
    },
    {
      path: "/HomePage/NewPageAll",
      element: <NewPageAll />,
    },
    {
      path: "/HomePage/ActivityPageAll",
      element: <ActivityPageAll />
    },
    {
      path: "/HomePage/Personnel",
      element: <PersonnelTable />,
    },
    {
      path: "/HomePage/HistoryHospital",
      element: <HistoryHospital />,
    },
    {
      path: "/HomePage/StructureHospital",
      element: <StructureHos />
    },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
    },
  }
);

export default router;
