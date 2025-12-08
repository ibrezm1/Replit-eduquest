import SubjectCard from "../SubjectCard";

export default function SubjectCardExample() {
  return (
    <div className="max-w-xs">
      <SubjectCard
        id="math"
        name="Mathematics"
        icon="Calculator"
        color="bg-blue-500 dark:bg-blue-600"
        progress={45}
        onClick={(id) => console.log("Clicked subject:", id)}
      />
    </div>
  );
}
