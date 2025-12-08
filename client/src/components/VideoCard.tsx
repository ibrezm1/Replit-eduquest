import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, CheckCircle, Star } from "lucide-react";

interface VideoCardProps {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  points: number;
  watched: boolean;
  onClick: (id: string) => void;
}

export default function VideoCard({
  id,
  title,
  thumbnail,
  duration,
  points,
  watched,
  onClick,
}: VideoCardProps) {
  return (
    <Card
      className="cursor-pointer hover-elevate active-elevate-2 transition-transform overflow-visible"
      onClick={() => onClick(id)}
      data-testid={`card-video-${id}`}
    >
      <CardContent className="p-0">
        <div className="relative">
          <img
            src={thumbnail}
            alt={title}
            className="w-full aspect-video object-cover rounded-t-md"
          />
          <div className="absolute inset-0 bg-black/20 rounded-t-md flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
            <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
              <Play className="w-7 h-7 text-primary ml-1" />
            </div>
          </div>
          <Badge
            className="absolute bottom-2 right-2 bg-black/70 text-white border-0"
            variant="secondary"
          >
            {duration}
          </Badge>
          {watched && (
            <div className="absolute top-2 right-2">
              <CheckCircle className="w-6 h-6 text-green-500 fill-white" />
            </div>
          )}
        </div>
        <div className="p-3">
          <h3 className="font-medium text-sm line-clamp-2 mb-2">{title}</h3>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium">{points} pts</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
