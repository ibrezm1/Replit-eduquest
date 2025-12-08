import { ThemeProvider } from "../ThemeProvider";
import ParentDashboard from "../ParentDashboard";

export default function ParentDashboardExample() {
  return (
    <ThemeProvider>
      <ParentDashboard onBack={() => console.log("Back clicked")} />
    </ThemeProvider>
  );
}
