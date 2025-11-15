import { motion } from "framer-motion";

const QuizGame = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] text-center text-foreground"
    >
      <h1 className="text-4xl font-bold mb-4">Quiz Game</h1>
      <p className="text-xl text-gray-400">Ainda estamos preparando as perguntas da IA. Volte em breve!</p>
    </motion.div>
  );
};

export default QuizGame;