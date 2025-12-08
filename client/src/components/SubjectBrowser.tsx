import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Filter } from "lucide-react";
import VideoCard from "./VideoCard";
import { videos, subjects } from "@/lib/mockData";

interface SubjectBrowserProps {
  subjectId: string;
  onBack: () => void;
  onSelectVideo: (videoId: string) => void;
}

export default function SubjectBrowser({
  subjectId,
  onBack,
  onSelectVideo,
}: SubjectBrowserProps) {
  const subject = subjects.find((s) => s.id === subjectId);
  const subjectVideos = videos.filter((v) => v.subject === subjectId);
  const [filter, setFilter] = useState<"all" | "watched" | "unwatched">("all");

  const filteredVideos = subjectVideos.filter((v) => {
    if (filter === "watched") return v.watched;
    if (filter === "unwatched") return !v.watched;
    return true;
  });

  if (!subject) {
    return (
      <div className="p-4 text-center">
        <p>Subject not found</p>
        <Button onClick={onBack} className="mt-4">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 bg-background z-10 border-b border-border">
        <div className="flex items-center gap-2 p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            data-testid="button-back-subject"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-semibold text-lg">{subject.name}</h1>
            <p className="text-sm text-muted-foreground">
              {subjectVideos.length} videos
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 pb-3 overflow-x-auto">
          <Button
            variant={filter === "all" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setFilter("all")}
            data-testid="filter-all"
          >
            All
          </Button>
          <Button
            variant={filter === "unwatched" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setFilter("unwatched")}
            data-testid="filter-unwatched"
          >
            Not Watched
          </Button>
          <Button
            variant={filter === "watched" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setFilter("watched")}
            data-testid="filter-watched"
          >
            Completed
          </Button>
        </div>
      </div>

      <div className="p-4">
        {filteredVideos.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Filter className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No videos match your filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} {...video} onClick={onSelectVideo} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
