import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { Link } from "react-router-dom";

interface Video {
  id: number;
  title: string;
  description?: string;
}

interface VideoPage {
  content: Video[];
  totalPages?: number;
  totalElements?: number;
  number?: number;
  size?: number;
}

const fetchVideos = async (): Promise<VideoPage> => {
  const res = await axios.get("http://localhost:8080/videos");
  return res.data;
};

function VideoList() {
  const { data, isLoading, error } = useQuery<VideoPage>({
    queryKey: ["videos"],
    queryFn: fetchVideos,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error instanceof Error) return <div>Error: {error.message}</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Video List</h1>
      <ul>
        {data?.content?.map((video) => (
          <li key={video.id} className="mb-2">
            <Link
              to={`/videos/${video.id}`}
              className="text-blue-500 hover:underline"
            >
              {video.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default VideoList;
