import { Outlet } from "react-router-dom";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Navbar } from "@/components/Navbar";
import { AnimatedBackground } from "@/components/AnimatedBackground";

const Index = () => {
  return (
    <div className="relative min-h-screen flex flex-col">
      <AnimatedBackground />
      <Navbar />
      <main className="flex-grow container mx-auto p-4 relative z-10">
        <Outlet />
      </main>
      <MadeWithDyad />
    </div>
  );
};

export default Index;