import { ThemeProvider } from "../ThemeProvider";
import ProfilePage from "../ProfilePage";

export default function ProfilePageExample() {
  return (
    <ThemeProvider>
      <ProfilePage
        onOpenParentDashboard={() => console.log("Open parent dashboard")}
        onOpenModeratorPanel={() => console.log("Open moderator panel")}
        onChangeCountry={() => console.log("Change country")}
      />
    </ThemeProvider>
  );
}
