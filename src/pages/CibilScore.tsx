import React, { useState } from "react";
import Navbar2 from "../components/Navbar2";
import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle, CheckCircle, RefreshCcw } from "lucide-react";

const CibilScore: React.FC = () => {
  const [score, setScore] = useState(720);
  const maxScore = 900;

  const getScoreColor = (score: number) => {
    if (score < 550) return "from-red-500 to-orange-500";
    if (score < 700) return "from-yellow-400 to-yellow-500";
    return "from-green-400 to-emerald-500";
  };

  const handleRefresh = () => {
    const newScore = Math.floor(550 + Math.random() * 350);
    setScore(newScore);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <Navbar2 />

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg mx-auto p-6 text-center mt-10"
      >
        <h1 className="text-4xl font-extrabold text-yellow-400 mb-3">
          Your CIBIL Score
        </h1>
        <p className="text-gray-400 mb-8 text-sm">
          Keep track of your credit health and improve your financial confidence.
        </p>

        {/* CIBIL Score Gauge */}
        <div className="relative w-72 h-72 mx-auto mb-10">
          <motion.div
            className={`absolute inset-0 rounded-full bg-gradient-to-r ${getScoreColor(
              score
            )} blur-3xl opacity-40`}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
          <svg className="w-full h-full transform -rotate-90">
            <circle
              className="text-gray-800"
              strokeWidth="14"
              stroke="currentColor"
              fill="transparent"
              r="110"
              cx="144"
              cy="144"
            />
            <motion.circle
              className="text-yellow-400"
              strokeWidth="14"
              strokeLinecap="round"
              fill="transparent"
              r="110"
              cx="144"
              cy="144"
              strokeDasharray={2 * Math.PI * 110}
              strokeDashoffset={
                2 * Math.PI * 110 * (1 - score / maxScore)
              }
              style={{
                stroke: `url(#gradient)`,
              }}
              initial={{ strokeDashoffset: 2 * Math.PI * 110 }}
              animate={{
                strokeDashoffset:
                  2 * Math.PI * 110 * (1 - score / maxScore),
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#facc15" />
                <stop offset="50%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              key={score}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-6xl font-extrabold text-white drop-shadow-lg"
            >
              {score}
            </motion.div>
            <div className="text-gray-400 text-sm mt-1">/ {maxScore}</div>
            <div
              className={`mt-2 text-sm font-semibold ${
                score < 550
                  ? "text-red-400"
                  : score < 700
                  ? "text-yellow-400"
                  : "text-green-400"
              }`}
            >
              {score < 550
                ? "Poor"
                : score < 700
                ? "Fair"
                : "Excellent"}
            </div>
          </div>
        </div>

        {/* Insights Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-gray-900/60 p-6 rounded-3xl shadow-lg space-y-4 text-left backdrop-blur-md"
        >
          <h2 className="text-xl font-semibold text-yellow-400 mb-2">
            💡 Insights
          </h2>
          <div className="space-y-3 text-gray-300">
            <InsightItem
              icon={<TrendingUp size={20} className="text-green-400" />}
              text="Maintain timely payments to boost your credit score."
            />
            <InsightItem
              icon={<CheckCircle size={20} className="text-yellow-400" />}
              text="Keep your credit utilization below 30% for a healthy ratio."
            />
            <InsightItem
              icon={<AlertTriangle size={20} className="text-red-400" />}
              text="Avoid multiple loan inquiries in a short period."
            />
          </div>
        </motion.div>

        {/* Refresh Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRefresh}
          className="mt-8 flex items-center justify-center gap-2 w-full py-3 bg-yellow-400 text-black font-bold rounded-2xl shadow-lg hover:shadow-yellow-500/40 transition-all"
        >
          <RefreshCcw size={18} /> Refresh Score
        </motion.button>
      </motion.div>
    </div>
  );
};

const InsightItem: React.FC<{ icon: React.ReactNode; text: string }> = ({
  icon,
  text,
}) => (
  <div className="flex items-start gap-3">
    <div className="mt-1">{icon}</div>
    <p className="text-sm leading-snug">{text}</p>
  </div>
);

export default CibilScore;
