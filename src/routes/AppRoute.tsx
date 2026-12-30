import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "../pages";

const AppRoute = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoute;
