import { BrowserRouter } from "react-router-dom";
import AppRoute from "./routes/appRoute.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <AppRoute />
    </BrowserRouter>
  );
};

export default App;
