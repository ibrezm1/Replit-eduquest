import PointsDisplay from "./PointsDisplay";
import AchievementCard from "./AchievementCard";
import Leaderboard from "./Leaderboard";
import { userProfile, achievements, leaderboard } from "@/lib/mockData";

export default function RewardsPage() {
  return (
    <div className="pb-20 p-4 space-y-6">
      <PointsDisplay
        totalPoints={userProfile.totalPoints}
        videosWatched={userProfile.videosWatched}
        quizzesCompleted={userProfile.quizzesCompleted}
        currentStreak={userProfile.currentStreak}
      />

      <div>
        <h2 className="text-xl font-bold mb-4">Achievements</h2>
        <div className="space-y-3">
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.id} {...achievement} />
          ))}
        </div>
      </div>

      <Leaderboard entries={leaderboard} />
    </div>
  );
}
