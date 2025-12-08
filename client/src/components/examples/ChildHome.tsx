import ChildHome from "../ChildHome";

export default function ChildHomeExample() {
  return (
    <ChildHome
      onSelectSubject={(id) => console.log("Subject:", id)}
      onSelectVideo={(id) => console.log("Video:", id)}
    />
  );
}
