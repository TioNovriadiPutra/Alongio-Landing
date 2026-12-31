import { Analytics } from "@vercel/analytics/react";
import { MotionConfig } from "motion/react";
import { Toast } from "./components/shared";
import { AppRoute } from "./routes";

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AppRoute />
      <Toast />
      <Analytics />
    </MotionConfig>
  );
};

export default App;
