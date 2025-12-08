import PointsDisplay from "../PointsDisplay";
import { userProfile } from "@/lib/mockData";

export default function PointsDisplayExample() {
  return (
    <div className="max-w-sm">
      <PointsDisplay
        totalPoints={userProfile.totalPoints}
        videosWatched={userProfile.videosWatched}
        quizzesCompleted={userProfile.quizzesCompleted}
        currentStreak={userProfile.currentStreak}
      />
    </div>
  );
}
