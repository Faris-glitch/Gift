import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import EnvelopeScreen from "./components/EnvelopeScreen";
import RoseBurst from "./components/RoseBurst";
import ScrollGarden from "./components/ScrollGarden";

type ScreenState = "envelope" | "burst" | "garden";

export default function App() {
  const [screen, setScreen] = useState<ScreenState>("envelope");

  const handleOpenEnvelope = () => {
    setScreen("burst");
  };

  const handleEnterGarden = () => {
    setScreen("garden");
  };

  return (
    <main className="w-full min-h-screen bg-stone-100 text-stone-800 antialiased overflow-hidden">
      <AnimatePresence mode="wait">
        {screen === "envelope" && (
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="w-full h-full"
          >
            <EnvelopeScreen onOpen={handleOpenEnvelope} />
          </motion.div>
        )}

        {screen === "burst" && (
          <motion.div
            key="burst"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ y: "-100vh" }} // Sleek curtain slide up reveal effect!
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="w-full h-full"
          >
            <RoseBurst onEnter={handleEnterGarden} />
          </motion.div>
        )}

        {screen === "garden" && (
          <motion.div
            key="garden"
            initial={{ opacity: 0, y: "100vh" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
            className="w-full h-full"
          >
            <ScrollGarden />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

