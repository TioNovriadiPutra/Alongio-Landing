import { MotionConfig } from "motion/react";
import { AppRoute } from "./routes";

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AppRoute />
    </MotionConfig>
  );
};

export default App;
