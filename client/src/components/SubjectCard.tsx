import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Calculator, Microscope, BookOpen, Globe, Palette, Music, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Calculator,
  Microscope,
  BookOpen,
  Globe,
  Palette,
  Music,
};

interface SubjectCardProps {
  id: string;
  name: string;
  icon: string;
  color: string;
  progress: number;
  onClick: (id: string) => void;
}

export default function SubjectCard({ id, name, icon, color, progress, onClick }: SubjectCardProps) {
  const Icon = iconMap[icon] || BookOpen;

  return (
    <Card
      className="cursor-pointer hover-elevate active-elevate-2 transition-transform overflow-visible"
      onClick={() => onClick(id)}
      data-testid={`card-subject-${id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base truncate">{name}</h3>
            <p className="text-sm text-muted-foreground">{progress}% complete</p>
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </CardContent>
    </Card>
  );
}
