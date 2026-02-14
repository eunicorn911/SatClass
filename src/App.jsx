import "./App.css"
import Favorites from "./Pages/Favorites";
import Home from "./Pages/Home";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./css/App.css"

function App() {

  return (
      <>
        <div>
          <Navbar />
        </div>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </>
  )
}

export default App;