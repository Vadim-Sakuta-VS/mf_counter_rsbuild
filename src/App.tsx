import './App.css';
import AppInit from "./AppInit.tsx";
import { BrowserRouter } from "react-router";

const App = () => {
  return (
    <div className="content">
      <BrowserRouter>
          <AppInit />
      </BrowserRouter>
    </div>
  );
};

export default App;
