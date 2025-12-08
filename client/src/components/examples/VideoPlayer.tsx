import VideoPlayer from "../VideoPlayer";

export default function VideoPlayerExample() {
  return (
    <VideoPlayer
      video={{
        id: "v1",
        title: "Counting Fun: Numbers 1-10",
        youtubeId: "DR-cfDsHCGA",
        points: 50,
        watched: false,
      }}
      onBack={() => console.log("Back clicked")}
      onComplete={() => console.log("Complete clicked")}
    />
  );
}
