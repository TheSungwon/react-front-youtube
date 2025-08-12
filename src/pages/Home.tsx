import { useQuery } from "@tanstack/react-query";
import { fetchVideos } from "../api/videos";
import VideoCard from "../components/VideoCard";

type Video = {
  id: number;
  title: string;
  description: string;
  filename: string;
  contentType: string;
  size: number;
  uploadedAt: string;
};

export default function Home() {
  const {
    data: videos,
    isLoading,
    error,
  } = useQuery<Video[]>({
    queryKey: ["videos"],
    queryFn: fetchVideos,
  });

  if (isLoading) return <p>로딩 중...</p>;
  if (error) return <p>오류가 발생했습니다.</p>;

  if (!videos) return null;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">영상 목록</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {videos?.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </main>
  );
}
