import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import CountrySelector from "@/components/CountrySelector";
import BottomNav from "@/components/BottomNav";
import ChildHome from "@/components/ChildHome";
import SubjectBrowser from "@/components/SubjectBrowser";
import VideoPlayer from "@/components/VideoPlayer";
import QuizCard from "@/components/QuizCard";
import RewardsPage from "@/components/RewardsPage";
import ProfilePage from "@/components/ProfilePage";
import ParentDashboard from "@/components/ParentDashboard";
import ModeratorPanel from "@/components/ModeratorPanel";
import { videos, quizQuestions } from "@/lib/mockData";

type View =
  | "onboarding"
  | "home"
  | "learn"
  | "rewards"
  | "profile"
  | "subject"
  | "video"
  | "quiz"
  | "parent"
  | "moderator";

function App() {
  const [view, setView] = useState<View>("onboarding");
  const [activeNav, setActiveNav] = useState<"home" | "learn" | "rewards" | "profile">("home");
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [hasOnboarded, setHasOnboarded] = useState(false);

  const handleOnboardingComplete = (country: string, board: string) => {
    console.log("Selected:", country, board);
    setHasOnboarded(true);
    setView("home");
  };

  const handleNavigation = (item: "home" | "learn" | "rewards" | "profile") => {
    setActiveNav(item);
    if (item === "home") setView("home");
    else if (item === "learn") setView("home");
    else if (item === "rewards") setView("rewards");
    else if (item === "profile") setView("profile");
  };

  const handleSelectSubject = (subjectId: string) => {
    setSelectedSubject(subjectId);
    setView("subject");
  };

  const handleSelectVideo = (videoId: string) => {
    setSelectedVideo(videoId);
    setView("video");
  };

  const handleVideoComplete = () => {
    setView("quiz");
  };

  const handleQuizComplete = (score: number, total: number) => {
    console.log("Quiz completed:", score, "/", total);
  };

  const handleBack = () => {
    if (view === "subject") {
      setView("home");
      setSelectedSubject(null);
    } else if (view === "video") {
      if (selectedSubject) {
        setView("subject");
      } else {
        setView("home");
      }
      setSelectedVideo(null);
    } else if (view === "quiz") {
      setView("home");
      setSelectedVideo(null);
    } else if (view === "parent" || view === "moderator") {
      setView("profile");
    }
  };

  const video = selectedVideo ? videos.find((v) => v.id === selectedVideo) : null;
  const videoQuizzes = selectedVideo
    ? quizQuestions.filter((q) => q.videoId === selectedVideo)
    : quizQuestions.slice(0, 3);

  const showBottomNav = ["home", "learn", "rewards", "profile", "subject"].includes(view);

  const renderView = () => {
    if (!hasOnboarded && view === "onboarding") {
      return <CountrySelector onSelect={handleOnboardingComplete} />;
    }

    switch (view) {
      case "home":
      case "learn":
        return (
          <ChildHome
            onSelectSubject={handleSelectSubject}
            onSelectVideo={handleSelectVideo}
          />
        );
      case "subject":
        return selectedSubject ? (
          <SubjectBrowser
            subjectId={selectedSubject}
            onBack={handleBack}
            onSelectVideo={handleSelectVideo}
          />
        ) : null;
      case "video":
        return video ? (
          <VideoPlayer
            video={video}
            onBack={handleBack}
            onComplete={handleVideoComplete}
          />
        ) : null;
      case "quiz":
        return (
          <QuizCard
            questions={videoQuizzes.length > 0 ? videoQuizzes : quizQuestions}
            onComplete={handleQuizComplete}
            onBack={handleBack}
          />
        );
      case "rewards":
        return <RewardsPage />;
      case "profile":
        return (
          <ProfilePage
            onOpenParentDashboard={() => setView("parent")}
            onOpenModeratorPanel={() => setView("moderator")}
            onChangeCountry={() => {
              setHasOnboarded(false);
              setView("onboarding");
            }}
          />
        );
      case "parent":
        return <ParentDashboard onBack={handleBack} />;
      case "moderator":
        return <ModeratorPanel onBack={handleBack} />;
      default:
        return null;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-background">
            {renderView()}
            {showBottomNav && hasOnboarded && (
              <BottomNav active={activeNav} onNavigate={handleNavigation} />
            )}
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
