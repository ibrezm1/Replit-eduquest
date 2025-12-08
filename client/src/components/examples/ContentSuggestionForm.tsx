import ContentSuggestionForm from "../ContentSuggestionForm";

export default function ContentSuggestionFormExample() {
  return (
    <div className="max-w-md">
      <ContentSuggestionForm
        onSubmit={(data) => console.log("Submitted:", data)}
      />
    </div>
  );
}
