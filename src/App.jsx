import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import "./App.css";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="twodivs">
        <Sidebar />
        <MainContent />
      </div>
      <Footer></Footer>
    </div>
  );
}

export default App;
