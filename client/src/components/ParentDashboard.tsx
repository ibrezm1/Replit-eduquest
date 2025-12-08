import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { BarChart3, Star, Plus, Settings, Moon, Sun, ArrowLeft } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import ContentSuggestionForm from "./ContentSuggestionForm";
import ContentSuggestionCard from "./ContentSuggestionCard";
import StarRating from "./StarRating";
import { videos, contentSuggestions, parentProfile } from "@/lib/mockData";

interface ParentDashboardProps {
  onBack: () => void;
}

export default function ParentDashboard({ onBack }: ParentDashboardProps) {
  const { theme, toggleTheme } = useTheme();
  const [suggestions, setSuggestions] = useState(contentSuggestions);
  const [videoRatings, setVideoRatings] = useState<Record<string, number>>({
    v1: 4,
    v2: 5,
    v3: 3,
  });

  const handleVote = (id: string) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, votes: s.votes + 1 } : s))
    );
  };

  const handleSubmitSuggestion = (data: {
    youtubeUrl: string;
    title: string;
    subject: string;
    gradeLevel: string;
    notes: string;
  }) => {
    const newSuggestion = {
      id: `s${suggestions.length + 1}`,
      title: data.title,
      youtubeUrl: data.youtubeUrl,
      subject: data.subject,
      gradeLevel: data.gradeLevel,
      submittedBy: parentProfile.name,
      votes: 0,
      status: "pending" as const,
    };
    setSuggestions((prev) => [newSuggestion, ...prev]);
  };

  const handleRate = (videoId: string, rating: number) => {
    setVideoRatings((prev) => ({ ...prev, [videoId]: rating }));
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 bg-background z-10 border-b border-border">
        <div className="flex items-center justify-between gap-4 p-4 max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-back-parent">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="font-semibold text-lg">Parent Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-toggle-theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-settings">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="p-4 max-w-6xl mx-auto pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Star className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{parentProfile.ratingsGiven}</p>
                <p className="text-sm text-muted-foreground">Videos Rated</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Plus className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{parentProfile.suggestionsSubmitted}</p>
                <p className="text-sm text-muted-foreground">Suggestions</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">87</p>
                <p className="text-sm text-muted-foreground">Community Impact</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="rate" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="rate" data-testid="tab-rate">Rate Content</TabsTrigger>
            <TabsTrigger value="suggest" data-testid="tab-suggest">Suggest New</TabsTrigger>
            <TabsTrigger value="community" data-testid="tab-community">Community</TabsTrigger>
          </TabsList>

          <TabsContent value="rate" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Rate Watched Videos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {videos.filter((v) => v.watched).map((video) => (
                  <div
                    key={video.id}
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                    data-testid={`rating-row-${video.id}`}
                  >
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-24 h-14 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{video.title}</p>
                      <p className="text-sm text-muted-foreground">{video.duration}</p>
                    </div>
                    <StarRating
                      rating={videoRatings[video.id] || 0}
                      onRate={(rating) => handleRate(video.id, rating)}
                      size="md"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="suggest">
            <ContentSuggestionForm onSubmit={handleSubmitSuggestion} />
          </TabsContent>

          <TabsContent value="community" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Community Suggestions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {suggestions.map((suggestion) => (
                  <ContentSuggestionCard
                    key={suggestion.id}
                    {...suggestion}
                    onVote={handleVote}
                  />
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
