import AchievementCard from "../AchievementCard";
import { achievements } from "@/lib/mockData";

export default function AchievementCardExample() {
  return (
    <div className="max-w-sm space-y-4">
      {achievements.slice(0, 2).map((achievement) => (
        <AchievementCard key={achievement.id} {...achievement} />
      ))}
    </div>
  );
}
