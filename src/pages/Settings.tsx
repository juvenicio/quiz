import { motion } from "framer-motion";
import { ModeToggle } from "@/components/ui/theme-toggle";

const Settings = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] text-center text-foreground"
    >
      <h1 className="text-4xl font-bold mb-8">Configurações</h1>
      <div className="flex items-center space-x-4 p-4 border rounded-lg bg-card shadow-lg">
        <span className="text-xl">Alternar Tema:</span>
        <ModeToggle />
      </div>
      <p className="text-lg text-gray-400 mt-8">Mais opções de configuração em breve!</p>
    </motion.div>
  );
};

export default Settings;