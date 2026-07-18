import { motion } from "framer-motion";

export default function EntryScreen({ onEnter }) {
  return (
    <motion.div
      onClick={onEnter}
      className="fixed inset-0 bg-[#0B3D2E] flex items-center justify-center cursor-pointer z-50"
    >
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="w-40 h-40 rounded-full border-4 border-yellow-400 flex items-center justify-center shadow-[0_0_40px_#FFD700]"
      >
        <div className="text-center text-yellow-300">
          <h2 className="text-xl font-bold">🙏</h2>
          <p className="font-semibold">ganpati bappa morya </p>
          <p>To Enter</p>
        </div>
      </motion.div>
    </motion.div>
  );
}