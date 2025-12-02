import React from "react";
import Header from "./components/Header";
import Heros from "./components/Heros";
import Card from "./components/Card";
import Teachers from "./components/Teachers";
import Studends from "./components/Studends";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="">
      <Header />
      <Heros />
      <Card />
      <Teachers />
      <Studends />
      <Footer />
    </div>
  );
}

export default App;
