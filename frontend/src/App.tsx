import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "../components/Header";

import CreateInspection from "./CreateInspection";
import Result from "./Result";
import EditResultPage from "./EditResultPage";
import History from "./History";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<History />} />
        <Route path="/create" element={<CreateInspection />} />
        <Route path="/result/:id" element={<Result />} />
        <Route path="/edit/:id" element={<EditResultPage />} />
      </Routes>
    </Router>
  );
}

export default App;
