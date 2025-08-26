"use client"
import Nav from "@/Components/Nav";
import Main from "@/Components/Main";
import Footer from "@/Components/Footer";
import { useState } from "react";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false)
  const handleClick = () =>{
    setIsOpen(!isOpen)
  }
  return (
    <div className= " ">
      <Nav isOpen={isOpen} handleClick={handleClick} />
      <Main isOpen={isOpen}/>
      <Footer />
    </div>
  );
}
