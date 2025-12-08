import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Star, CheckCircle } from "lucide-react";

interface VideoPlayerProps {
  video: {
    id: string;
    title: string;
    youtubeId: string;
    points: number;
    watched: boolean;
  };
  onBack: () => void;
  onComplete: () => void;
}

export default function VideoPlayer({ video, onBack, onComplete }: VideoPlayerProps) {
  const [hasWatched, setHasWatched] = useState(video.watched);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleVideoEnd = () => {
    if (!hasWatched) {
      setHasWatched(true);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 bg-background z-10 border-b border-border">
        <div className="flex items-center gap-2 p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            data-testid="button-back-video"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-semibold truncate flex-1">{video.title}</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="aspect-video bg-black rounded-xl overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&enablejsapi=1`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={() => {
              setTimeout(handleVideoEnd, 5000);
            }}
          />
        </div>

        <Card>
          <CardContent className="p-4 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-5 h-5 fill-current" />
                <span className="font-bold text-lg">{video.points}</span>
              </div>
              <span className="text-muted-foreground">points for watching</span>
            </div>
            {hasWatched ? (
              <Badge variant="secondary" className="gap-1">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Completed
              </Badge>
            ) : (
              <Badge variant="outline">In Progress</Badge>
            )}
          </CardContent>
        </Card>

        {hasWatched && (
          <Button
            className="w-full"
            size="lg"
            onClick={onComplete}
            data-testid="button-take-quiz"
          >
            Take Quiz to Earn More Points!
          </Button>
        )}

        {showCelebration && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <Card className="p-8 text-center animate-bounce">
              <div className="text-6xl mb-4">
                <Star className="w-16 h-16 text-amber-500 fill-amber-500 mx-auto" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Great Job!</h2>
              <p className="text-muted-foreground">
                You earned {video.points} points!
              </p>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
