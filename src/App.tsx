import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { MotionConfig } from "motion/react";
import { Toast } from "./components/shared";
import { AppRoute } from "./routes";

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AppRoute />
      <Toast />
      <Analytics />
      <SpeedInsights />
    </MotionConfig>
  );
};

export default App;
