import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Medal, Award } from "lucide-react";

interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  points: number;
  rank: number;
  isCurrentUser?: boolean;
}

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export default function Leaderboard({ entries }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-amber-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-700" />;
      default:
        return (
          <span className="w-6 h-6 flex items-center justify-center text-muted-foreground font-bold">
            {rank}
          </span>
        );
    }
  };

  const getRankBackground = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800";
      case 2:
        return "bg-gray-50 dark:bg-gray-800/20 border-gray-200 dark:border-gray-700";
      case 3:
        return "bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800";
      default:
        return "";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          Leaderboard
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className={`flex items-center gap-4 p-4 ${getRankBackground(entry.rank)} ${
                entry.isCurrentUser ? "bg-primary/5" : ""
              }`}
              data-testid={`leaderboard-entry-${entry.id}`}
            >
              <div className="w-8 flex justify-center">{getRankIcon(entry.rank)}</div>
              <Avatar className="h-12 w-12">
                <AvatarFallback
                  className={`${
                    entry.isCurrentUser
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  } font-semibold`}
                >
                  {entry.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className={`font-medium ${entry.isCurrentUser ? "text-primary" : ""}`}>
                  {entry.name}
                  {entry.isCurrentUser && (
                    <span className="text-xs ml-2 text-muted-foreground">(You)</span>
                  )}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">{entry.points.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
