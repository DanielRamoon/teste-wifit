import { BrowserRouter as Router } from "react-router-dom";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />

      <main className="p-4"></main>
    </Router>
  );
}

export default App;
