import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Create from "./pages/Create";
import Post from "./pages/Post";
import Archive from "./pages/Archive";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <div className="app-container">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<Create />} />
            <Route path="/edit/:id" element={<Create />} />
            <Route path="/post/:id" element={<Post />} />
            <Route path="/archive" element={<Archive />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
