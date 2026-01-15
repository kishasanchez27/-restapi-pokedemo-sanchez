"use client";
import { useState } from "react";
import Trail from "./components/Trail";
import ClientWrapper from "./components/ClientWrapper";

export default function HomeClient({ data }) {
  const [open, setOpen] = useState(true);
  
  return (
    <>
      <div onClick={() => setOpen(!open)} className="mb-8 cursor-pointer">
        <Trail open={open}>
          <span className="text-5xl font-bold text-amber-100 drop-shadow-lg">Welcome</span>
          <span className="text-5xl font-bold text-green-300 drop-shadow-lg">To The</span>
          <span className="text-5xl font-bold text-yellow-200 drop-shadow-lg">Pokémon</span>
          <span className="text-5xl font-bold text-amber-200 drop-shadow-lg">Forest!</span>
        </Trail>
      </div>
      
      <ClientWrapper data={data} />
    </>
  );
}