import { motion } from "framer-motion";

export default function TempleDoor({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex cursor-pointer bg-red-500"
      onClick={onComplete}
    >
      {/* Left Door */}
      <motion.div
        className="w-1/2 h-full bg-[#0B3D2E]"
        whileTap={{ x: "-100%" }}
        transition={{ duration: 1 }}
      />

      {/* Right Door */}
      <motion.div
        className="w-1/2 h-full bg-[#0B3D2E]"
        whileTap={{ x: "100%" }}
        transition={{ duration: 1 }}
      />

      {/* Golden Circle */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="w-40 h-40 rounded-full bg-yellow-400 shadow-[0_0_60px_#FFD700] flex items-center justify-center"
        >
          <div className="text-center text-green-900 font-bold">
            🙏
            <br />
            Touch
            <br />
            To Enter
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}