import App from "./App";
import Profile from "./Profile";
import ErrorPage from "./ErrorPage";
import Settings from "./Settings";
import homePageLoader from "./homePageLoader";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    loader: homePageLoader,
  },
  {
    path: "profile/:name?",
    element: <Profile />,
  },
  {
    path: "settings",
    element: <Settings />,
  },
];

export default routes;
