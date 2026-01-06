import React from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import Home from "./Home-page/Home";
import Gog from "./GOG-MOD/Gog";
import Search from "./GOG-MOD/Search";
import Bestseller from "./Best-seller folder/Bestseller";
import Update from "./New-releases/Update";
import Action from "./Action/Action";
import Adventure from "./Adventure/Adventure";
import About from "./About/About";
import Community from "./Community/Community";
import Support from "./Support/Support";
import Signin from "./Signin/Signin";
import Login from "./Login/Login";
import Welcome from "./Welcome/Welcome";

function App() {
  return (
    <>
      <Navbar />  {/* Shows on all pages */}

      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/gog" element={<Gog />} />
        <Route path="/search" element={<Search />} />
        <Route path="/bestseller" element={<Bestseller />} />
        <Route path="/newreleases" element={<Update />} />
        <Route path="/action" element={<Action />} />
        <Route path="/adventure" element={<Adventure />} />
        <Route path="/about" element={<About />} />
        <Route path="/community" element={<Community />} />
        <Route path="/support" element={<Support />} />

        {/* Auth Pages */}
        <Route path="/signin" element={<Signin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Welcome" element={<Welcome/>}/>
      </Routes>
    </>
  );
}

export default App;
