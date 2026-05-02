"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Greeting() {
  const [greeting, setGreeting] = useState("Hello");
  const [bg, setBg] = useState("bg-gray-200");

  useEffect(() => {
    const hour = new Date().getHours();

    if (hour < 12) {
      setGreeting("Good Morning ☀️");
      setBg("bg-yellow-100");
    } else if (hour < 17) {
      setGreeting("Good Afternoon 🌤️");
      setBg("bg-blue-100");
    } else if (hour < 20) {
      setGreeting("Good Evening 🌆");
      setBg("bg-orange-100");
    } else {
      setGreeting("Good Night 🌙");
      setBg("bg-gray-900 text-white");
    }
  }, []);

  return (
    <section className={`${bg} transition-all duration-500 p-10 text-center`}>
      <h1 className="text-4xl font-bold mb-4">{greeting}</h1>

      <p className="mb-6">
        Welcome to TimeVista — your personalized greeting experience.
      </p>

      <Image
        src="/time1.jpg"
        alt="Time"
        width={500}
        height={300}
        className="mx-auto rounded"
      />
    </section>
  );
}