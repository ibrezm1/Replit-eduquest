import VideoCard from "../VideoCard";

export default function VideoCardExample() {
  return (
    <div className="max-w-xs">
      <VideoCard
        id="v1"
        title="Counting Fun: Numbers 1-10"
        thumbnail="https://img.youtube.com/vi/DR-cfDsHCGA/mqdefault.jpg"
        duration="5:32"
        points={50}
        watched={false}
        onClick={(id) => console.log("Clicked video:", id)}
      />
    </div>
  );
}
