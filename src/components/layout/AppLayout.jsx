import { AnimatePresence, motion } from "motion/react";
import { useLocation, useOutlet } from "react-router-dom";
import ComposerProvider from "../../context/ComposerProvider";
import BottomNav from "./BottomNav";
import MobileHeader from "./MobileHeader";
import Sidebar from "./Sidebar";

/** Shell for signed-in pages: sidebar on desktop, header + tab bar on mobile. */
export default function AppLayout() {
  const location = useLocation();
  const outlet = useOutlet();

  return (
    <ComposerProvider>
      <Sidebar />
      <MobileHeader />
      <main className="pb-24 lg:pb-10 lg:pl-64 xl:pl-72">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomNav />
    </ComposerProvider>
  );
}
