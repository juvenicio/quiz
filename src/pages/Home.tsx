import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sparkles, Trophy, Settings as SettingsIcon } from "lucide-react";

const Home = () => {
  const buttonVariants = {
    hover: { scale: 1.05, boxShadow: "0px 0px 8px rgba(255,255,255,0.5)" },
    tap: { scale: 0.95 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] text-center"
    >
      <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-6 drop-shadow-lg">
        AI Quiz Master
      </h1>
      <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl">
        Desafie sua mente com quizzes gerados por IA e suba no ranking global!
      </p>

      <div className="space-y-4 md:space-y-0 md:space-x-6 flex flex-col md:flex-row">
        <Link to="/quiz">
          <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
            <Button className="w-64 h-16 text-xl bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white shadow-lg rounded-full">
              <Sparkles className="mr-2 h-6 w-6" /> Jogar Quiz
            </Button>
          </motion.div>
        </Link>
        <Link to="/ranking">
          <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
            <Button variant="outline" className="w-64 h-16 text-xl border-2 border-purple-500 text-purple-300 hover:bg-purple-900 hover:text-white shadow-lg rounded-full">
              <Trophy className="mr-2 h-6 w-6" /> Ranking
            </Button>
          </motion.div>
        </Link>
        <Link to="/settings">
          <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
            <Button variant="outline" className="w-64 h-16 text-xl border-2 border-pink-500 text-pink-300 hover:bg-pink-900 hover:text-white shadow-lg rounded-full">
              <SettingsIcon className="mr-2 h-6 w-6" /> Configurações
            </Button>
          </motion.div>
        </Link>
      </div>
    </motion.div>
  );
};

export default Home;