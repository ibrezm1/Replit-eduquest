import { Star, Flame, Video, HelpCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface PointsDisplayProps {
  totalPoints: number;
  videosWatched: number;
  quizzesCompleted: number;
  currentStreak: number;
}

export default function PointsDisplay({
  totalPoints,
  videosWatched,
  quizzesCompleted,
  currentStreak,
}: PointsDisplayProps) {
  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <CardContent className="p-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-4">
            <Star className="w-10 h-10 fill-current" />
          </div>
          <p className="text-5xl font-bold mb-1">{totalPoints.toLocaleString()}</p>
          <p className="text-primary-foreground/80">Total Points</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-4 text-center">
            <Video className="w-6 h-6 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold">{videosWatched}</p>
            <p className="text-xs text-muted-foreground">Videos</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <HelpCircle className="w-6 h-6 mx-auto mb-2 text-green-500" />
            <p className="text-2xl font-bold">{quizzesCompleted}</p>
            <p className="text-xs text-muted-foreground">Quizzes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Flame className="w-6 h-6 mx-auto mb-2 text-orange-500" />
            <p className="text-2xl font-bold">{currentStreak}</p>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
