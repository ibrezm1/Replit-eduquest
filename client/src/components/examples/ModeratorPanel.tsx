import { ThemeProvider } from "../ThemeProvider";
import ModeratorPanel from "../ModeratorPanel";

export default function ModeratorPanelExample() {
  return (
    <ThemeProvider>
      <ModeratorPanel onBack={() => console.log("Back clicked")} />
    </ThemeProvider>
  );
}
