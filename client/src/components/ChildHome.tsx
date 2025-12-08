import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Star, ChevronRight } from "lucide-react";
import SubjectCard from "./SubjectCard";
import VideoCard from "./VideoCard";
import { subjects, videos, userProfile } from "@/lib/mockData";
import mascotImage from "@assets/generated_images/friendly_owl_education_mascot.png";

interface ChildHomeProps {
  onSelectSubject: (subjectId: string) => void;
  onSelectVideo: (videoId: string) => void;
}

export default function ChildHome({ onSelectSubject, onSelectVideo }: ChildHomeProps) {
  const continueVideo = videos.find((v) => !v.watched);
  const recentVideos = videos.slice(0, 4);

  return (
    <div className="pb-20">
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 mb-6">
        <div className="flex items-center gap-4">
          <img
            src={mascotImage}
            alt="LearnQuest Mascot"
            className="w-20 h-20 object-contain"
          />
          <div className="flex-1">
            <h1 className="text-2xl font-bold mb-1" data-testid="text-greeting">
              Hi, {userProfile.name}!
            </h1>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              <span className="font-semibold">{userProfile.totalPoints.toLocaleString()} points</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-6">
        {continueVideo && (
          <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground overflow-visible">
            <CardContent className="p-4">
              <p className="text-sm opacity-80 mb-2">Continue Learning</p>
              <div className="flex items-center gap-4">
                <div className="relative w-24 h-14 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={continueVideo.thumbnail}
                    alt={continueVideo.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{continueVideo.title}</p>
                  <p className="text-sm opacity-80">{continueVideo.points} pts</p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onSelectVideo(continueVideo.id)}
                  data-testid="button-continue-video"
                >
                  <Play className="w-4 h-4 mr-1" />
                  Play
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Subjects</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                {...subject}
                onClick={onSelectSubject}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Recent Videos</h2>
            <Button variant="ghost" size="sm" data-testid="button-see-all-videos">
              See all
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {recentVideos.map((video) => (
              <VideoCard key={video.id} {...video} onClick={onSelectVideo} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
