import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  User,
  Settings,
  Moon,
  Sun,
  LogOut,
  Globe,
  BookOpen,
  Users,
  Shield,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { userProfile, countries, boards } from "@/lib/mockData";

interface ProfilePageProps {
  onOpenParentDashboard: () => void;
  onOpenModeratorPanel: () => void;
  onChangeCountry: () => void;
}

export default function ProfilePage({
  onOpenParentDashboard,
  onOpenModeratorPanel,
  onChangeCountry,
}: ProfilePageProps) {
  const { theme, toggleTheme } = useTheme();
  const country = countries.find((c) => c.id === userProfile.country);
  const board = boards[userProfile.country]?.find(
    (b) => b.id === userProfile.board
  );

  const level = Math.floor(userProfile.totalPoints / 500) + 1;
  const pointsInLevel = userProfile.totalPoints % 500;
  const progressToNextLevel = (pointsInLevel / 500) * 100;

  return (
    <div className="pb-20 p-4 space-y-4">
      <Card>
        <CardContent className="p-6 text-center">
          <Avatar className="w-24 h-24 mx-auto mb-4">
            <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
              {userProfile.avatar}
            </AvatarFallback>
          </Avatar>
          <h2 className="text-2xl font-bold mb-1">{userProfile.name}</h2>
          <Badge variant="secondary" className="mb-4">
            Level {level}
          </Badge>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress to Level {level + 1}</span>
              <span className="font-medium">{pointsInLevel}/500</span>
            </div>
            <Progress value={progressToNextLevel} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Learning Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{country?.flag}</span>
              <div>
                <p className="font-medium">{country?.name}</p>
                <p className="text-sm text-muted-foreground">{board?.name}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onChangeCountry}
              data-testid="button-change-country"
            >
              Change
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-between"
            onClick={toggleTheme}
            data-testid="button-toggle-theme-profile"
          >
            <span className="flex items-center gap-3">
              {theme === "dark" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              {theme === "dark" ? "Dark Mode" : "Light Mode"}
            </span>
            <Badge variant="secondary">{theme === "dark" ? "On" : "Off"}</Badge>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Parent & Moderator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3"
            onClick={onOpenParentDashboard}
            data-testid="button-parent-dashboard"
          >
            <BookOpen className="w-5 h-5" />
            Parent Dashboard
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start gap-3"
            onClick={onOpenModeratorPanel}
            data-testid="button-moderator-panel"
          >
            <Shield className="w-5 h-5" />
            Moderator Panel
          </Button>
        </CardContent>
      </Card>

      <Button
        variant="outline"
        className="w-full"
        data-testid="button-logout"
      >
        <LogOut className="w-4 h-4 mr-2" />
        Log Out
      </Button>
    </div>
  );
}
