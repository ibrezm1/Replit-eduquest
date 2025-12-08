import SubjectBrowser from "../SubjectBrowser";

export default function SubjectBrowserExample() {
  return (
    <SubjectBrowser
      subjectId="math"
      onBack={() => console.log("Back clicked")}
      onSelectVideo={(id) => console.log("Video:", id)}
    />
  );
}
