import ContentSuggestionCard from "../ContentSuggestionCard";
import { contentSuggestions } from "@/lib/mockData";

export default function ContentSuggestionCardExample() {
  return (
    <div className="max-w-md space-y-4">
      <ContentSuggestionCard
        {...contentSuggestions[0]}
        onVote={(id) => console.log("Voted:", id)}
        showModeratorActions={true}
        onApprove={(id) => console.log("Approved:", id)}
        onReject={(id) => console.log("Rejected:", id)}
      />
      <ContentSuggestionCard
        {...contentSuggestions[1]}
        onVote={(id) => console.log("Voted:", id)}
      />
    </div>
  );
}
