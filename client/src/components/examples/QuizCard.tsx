import QuizCard from "../QuizCard";
import { quizQuestions } from "@/lib/mockData";

export default function QuizCardExample() {
  return (
    <QuizCard
      questions={quizQuestions}
      onComplete={(score, total) => console.log("Quiz complete:", score, "/", total)}
      onBack={() => console.log("Back clicked")}
    />
  );
}
