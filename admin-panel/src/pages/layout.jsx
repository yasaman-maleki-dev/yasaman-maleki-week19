import React from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "../items/Navbar/Navbar";
import { Footer } from "../items/Footer/Footer";


export function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet /> 
      </main>
      <Footer />
    </>
  );
}
