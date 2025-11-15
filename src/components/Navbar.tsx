import { Link } from "react-router-dom";
import { ModeToggle } from "./ui/theme-toggle";
import { BrainCircuit } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="w-full p-4 flex items-center justify-between bg-background/80 backdrop-blur-sm shadow-md relative z-20">
      <Link to="/" className="flex items-center space-x-2">
        <BrainCircuit className="h-8 w-8 text-primary" />
        <span className="text-2xl font-bold text-foreground">AI Quiz Master</span>
      </Link>
      <div className="flex items-center space-x-4">
        <ModeToggle />
      </div>
    </nav>
  );
};