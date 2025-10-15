import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Plus,
  CreditCard,
  AlertTriangle,
  Lock,
  User,
  LifeBuoy,
  PieChart,
} from "lucide-react";
import { motion } from "framer-motion";
import Navbar2 from "../components/Navbar2";

interface Card {
  id: number;
  title: string;
  subtitle: string;
  number: string;
  secret: boolean;
  gradient: string;
}

interface Bill {
  id: number;
  title: string;
  amount: string;
  dueDate: string;
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const [cards, setCards] = useState<Card[]>([
    { id: 1, title: "Platinum", subtitle: "Rewards 5%", number: "**** **** **** 2451", secret: true, gradient: "from-indigo-500 to-blue-500" },
    { id: 2, title: "Gold", subtitle: "Cashback 3%", number: "**** **** **** 8741", secret: true, gradient: "from-pink-500 to-purple-500" },
    { id: 3, title: "Titanium", subtitle: "Miles 4%", number: "**** **** **** 1290", secret: true, gradient: "from-green-400 to-teal-400" },
    { id: 4, title: "Silver", subtitle: "Cashback 1%", number: "**** **** **** 9999", secret: true, gradient: "from-yellow-400 to-orange-400" },
    { id: 5, title: "Diamond", subtitle: "Premium 6%", number: "**** **** **** 1122", secret: true, gradient: "from-purple-600 to-pink-500" },
  ]);

  const [bills] = useState<Bill[]>([
    { id: 1, title: "Electricity Bill", amount: "₹4500", dueDate: "2025-10-20" },
    { id: 2, title: "Internet Bill", amount: "₹999", dueDate: "2025-10-18" },
  ]);

  const toggleSecret = (id: number) => {
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, secret: !c.secret } : c))
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <Navbar2 />

      <div className="max-w-7xl mx-auto p-6 space-y-12">
        {/* Pending Bills */}
        {bills.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gray-900/70 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-gray-700/50"
          >
            <h2 className="text-2xl font-bold mb-4 text-yellow-400">
              Pending Bills
            </h2>
            <div className="space-y-4">
              {bills.map((bill) => (
                <motion.div
                  key={bill.id}
                  whileHover={{ scale: 1.03 }}
                  className="flex justify-between items-center bg-gray-800/50 p-4 rounded-2xl cursor-pointer shadow-inner border border-gray-700 hover:bg-gray-700/60 transition"
                  onClick={() => navigate("/bill-payments")}
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle size={22} className="text-yellow-400" />
                    <div>
                      <div className="font-semibold">{bill.title}</div>
                      <div className="text-sm text-gray-400">
                        Due {bill.dueDate}
                      </div>
                    </div>
                  </div>
                  <div className="text-yellow-400 font-bold text-lg">
                    {bill.amount}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Cards Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-yellow-400">My Cards</h1>
            <button
              onClick={() => navigate("/add-card")}
              className="flex items-center gap-2 px-5 py-3 bg-yellow-400 text-black rounded-2xl shadow-lg hover:scale-105 transition"
            >
              <Plus size={18} /> Add New Card
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cards.map((card, i) => (
              <motion.div
                key={card.id}
                whileHover={{ y: -8, scale: 1.03 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`relative p-6 rounded-3xl shadow-2xl bg-gradient-to-r ${card.gradient} cursor-pointer hover:shadow-yellow-500/20 transition-all`}
                onClick={() => navigate(`/card/${card.id}`)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-xs opacity-70">CREDIT CARD</div>
                    <div className="mt-4 text-2xl font-semibold tracking-wide">
                      {card.title}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSecret(card.id);
                    }}
                    className="text-white/90 hover:text-white transition"
                  >
                    {card.secret ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                <div className="mt-6 text-lg tracking-widest font-mono">
                  {card.secret ? "**** **** **** ****" : card.number}
                </div>
                <div className="mt-3 text-sm opacity-90">{card.subtitle}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="pt-4"
        >
          <h2 className="text-2xl font-bold text-yellow-400 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            <FeatureCard title="Card Block" icon={<Lock size={26} />} onClick={() => navigate("/card-block")} />
            <FeatureCard title="PIN Management" icon={<CreditCard size={26} />} onClick={() => navigate("/pin-management")} />
            <FeatureCard title="CIBIL Score" icon={<PieChart size={26} />} onClick={() => navigate("/cibil-score")} />
            <FeatureCard title="Profile" icon={<User size={26} />} onClick={() => navigate("/profile")} />
            <FeatureCard title="Support" icon={<LifeBuoy size={26} />} onClick={() => navigate("/support")} />
          </div>
        </motion.div>

        <Chatbot />
      </div>
    </div>
  );
};

// Reusable Feature Card
const FeatureCard: React.FC<{ title: string; icon: React.ReactNode; onClick: () => void }> = ({
  title,
  icon,
  onClick,
}) => (
  <motion.div
    whileHover={{ scale: 1.08, rotate: 1 }}
    transition={{ type: "spring", stiffness: 200, damping: 10 }}
    onClick={onClick}
    className="flex flex-col items-center justify-center gap-3 p-5 rounded-2xl bg-gray-800/50 border border-gray-700 shadow-lg hover:shadow-yellow-400/10 cursor-pointer backdrop-blur-md transition-all duration-300"
  >
    <div className="p-3 bg-yellow-400/10 rounded-full">{icon}</div>
    <span className="text-sm font-semibold">{title}</span>
  </motion.div>
);

// Chatbot Component
const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<{ from: "user" | "bot"; text: string }[]>([
      { from: "bot", text: "Hi there 👋! How can I help you today?" },
    ]);
  
    const sendMessage = () => {
      if (!input.trim()) return;
      const userMsg = { from: "user", text: input };
      const botReply = {
        from: "bot",
        text: "Thanks for reaching out! Our team will get back to you soon 💬",
      };
      setMessages((prev) => [...prev, userMsg, botReply]);
      setInput("");
    };
  
    return (
      <>
        {/* Floating Button */}
        <div
          className="fixed bottom-6 right-6 bg-yellow-400 p-4 rounded-full shadow-2xl cursor-pointer hover:scale-110 transition z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          💬
        </div>
  
        {/* Chat Window */}
        {isOpen && (
          <div className="fixed bottom-20 right-6 w-80 bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50">
            <div className="bg-yellow-400 text-black font-semibold p-3 flex justify-between items-center">
              <span>CredX Support</span>
              <button onClick={() => setIsOpen(false)} className="text-black hover:text-gray-800 transition">
                ✕
              </button>
            </div>
  
            <div className="flex-1 p-3 overflow-y-auto space-y-2 h-64">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-2 rounded-lg max-w-[80%] ${
                    msg.from === "user"
                      ? "bg-yellow-400 text-black ml-auto"
                      : "bg-gray-800 text-white"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
  
            <div className="flex items-center gap-2 p-3 border-t border-gray-700">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 bg-gray-800 text-white text-sm p-2 rounded-lg focus:outline-none"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button
                onClick={sendMessage}
                className="bg-yellow-400 text-black px-3 py-2 rounded-lg hover:scale-105 transition"
              >
                ➤
              </button>
            </div>
          </div>
        )}
      </>
    );
  };
  

export default Dashboard;
