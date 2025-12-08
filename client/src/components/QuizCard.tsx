import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, Star, ChevronLeft } from "lucide-react";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  points: number;
}

interface QuizCardProps {
  questions: Question[];
  onComplete: (score: number, totalPoints: number) => void;
  onBack: () => void;
}

export default function QuizCard({ questions, onComplete, onBack }: QuizCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const isCorrect = selectedAnswer === currentQuestion?.correctAnswer;
  const totalPossiblePoints = questions.reduce((sum, q) => sum + q.points, 0);

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    setShowResult(true);
    if (isCorrect) {
      setTotalScore((prev) => prev + currentQuestion.points);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
      const finalScore = isCorrect ? totalScore + currentQuestion.points : totalScore;
      onComplete(finalScore, totalPossiblePoints);
    }
  };

  if (isFinished) {
    const percentage = Math.round((totalScore / totalPossiblePoints) * 100);
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="max-w-md w-full text-center p-8">
          <div className="mb-6">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Star className="w-12 h-12 text-primary fill-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
            <p className="text-muted-foreground">
              You scored {percentage}% and earned {totalScore} points!
            </p>
          </div>
          <Button onClick={onBack} className="w-full" data-testid="button-finish-quiz">
            Continue Learning
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 bg-background z-10 border-b border-border">
        <div className="flex items-center gap-2 p-4">
          <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-back-quiz">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">
              Question {currentIndex + 1} of {questions.length}
            </p>
            <Progress value={progress} className="h-2 mt-1" />
          </div>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-medium">{totalScore}</span>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-2xl mx-auto">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl leading-relaxed">
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{currentQuestion.points} points</span>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {currentQuestion.options.map((option, index) => {
            let cardClass = "cursor-pointer transition-all";
            if (showResult) {
              if (index === currentQuestion.correctAnswer) {
                cardClass += " border-green-500 bg-green-50 dark:bg-green-950/30";
              } else if (index === selectedAnswer && !isCorrect) {
                cardClass += " border-red-500 bg-red-50 dark:bg-red-950/30";
              }
            } else if (selectedAnswer === index) {
              cardClass += " border-primary bg-primary/5";
            } else {
              cardClass += " hover-elevate active-elevate-2";
            }

            return (
              <Card
                key={index}
                className={cardClass}
                onClick={() => handleSelect(index)}
                data-testid={`option-${index}`}
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                      showResult && index === currentQuestion.correctAnswer
                        ? "bg-green-500 text-white"
                        : showResult && index === selectedAnswer && !isCorrect
                        ? "bg-red-500 text-white"
                        : selectedAnswer === index
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {showResult && index === currentQuestion.correctAnswer ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : showResult && index === selectedAnswer && !isCorrect ? (
                      <XCircle className="w-5 h-5" />
                    ) : (
                      String.fromCharCode(65 + index)
                    )}
                  </div>
                  <span className="text-base">{option}</span>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {!showResult ? (
          <Button
            className="w-full"
            size="lg"
            onClick={handleSubmit}
            disabled={selectedAnswer === null}
            data-testid="button-submit-answer"
          >
            Check Answer
          </Button>
        ) : (
          <div className="space-y-4">
            <Card
              className={`p-4 ${
                isCorrect
                  ? "bg-green-50 dark:bg-green-950/30 border-green-500"
                  : "bg-red-50 dark:bg-red-950/30 border-red-500"
              }`}
            >
              <div className="flex items-center gap-3">
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-500" />
                )}
                <div>
                  <p className="font-semibold">
                    {isCorrect ? "Correct!" : "Not quite right"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {isCorrect
                      ? `You earned ${currentQuestion.points} points!`
                      : `The correct answer was: ${currentQuestion.options[currentQuestion.correctAnswer]}`}
                  </p>
                </div>
              </div>
            </Card>
            <Button
              className="w-full"
              size="lg"
              onClick={handleNext}
              data-testid="button-next-question"
            >
              {currentIndex < questions.length - 1 ? "Next Question" : "See Results"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
