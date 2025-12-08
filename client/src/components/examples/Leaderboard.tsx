import Leaderboard from "../Leaderboard";
import { leaderboard } from "@/lib/mockData";

export default function LeaderboardExample() {
  return (
    <div className="max-w-md">
      <Leaderboard entries={leaderboard} />
    </div>
  );
}
