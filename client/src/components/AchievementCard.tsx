import { Card, CardContent } from "@/components/ui/card";
import { Play, Trophy, Flame, Compass, Star, Lock, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Play,
  Trophy,
  Flame,
  Compass,
  Star,
};

interface AchievementCardProps {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  icon: string;
}

export default function AchievementCard({
  id,
  title,
  description,
  earned,
  icon,
}: AchievementCardProps) {
  const Icon = iconMap[icon] || Star;

  return (
    <Card
      className={`transition-all ${
        earned ? "" : "opacity-60"
      }`}
      data-testid={`achievement-${id}`}
    >
      <CardContent className="p-4 flex items-center gap-4">
        <div
          className={`w-14 h-14 rounded-full flex items-center justify-center ${
            earned
              ? "bg-primary/10"
              : "bg-muted"
          }`}
        >
          {earned ? (
            <Icon className="w-7 h-7 text-primary" />
          ) : (
            <Lock className="w-6 h-6 text-muted-foreground" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {earned && (
          <div className="text-green-500">
            <Trophy className="w-5 h-5" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
