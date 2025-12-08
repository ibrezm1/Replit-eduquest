import { useState } from "react";
import BottomNav from "../BottomNav";

export default function BottomNavExample() {
  const [active, setActive] = useState<"home" | "learn" | "rewards" | "profile">("home");
  
  return (
    <div className="h-24 relative">
      <BottomNav active={active} onNavigate={setActive} />
    </div>
  );
}
