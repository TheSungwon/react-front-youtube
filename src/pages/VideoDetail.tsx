import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useParams } from "react-router-dom";

interface VideoDetailDto {
  id: number;
  title: string;
  description?: string;
  contentType?: string;
  size?: number;
}

const fetchVideoDetail = async (id: string): Promise<VideoDetailDto> => {
  const res = await axios.get(`http://localhost:8080/videos/${id}`);
  return res.data;
};

function VideoDetail() {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, error } = useQuery<VideoDetailDto>({
    queryKey: ["video", id],
    queryFn: () => fetchVideoDetail(id as string),
    enabled: !!id, //id가 있을때만 실행
  });

  if (isLoading) return <div>Loading...</div>;
  if (error instanceof Error) return <div>Error: {error.message}</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">{data?.title}</h1>
      <p className="text-sm text-gray-600 mb-4">{data?.description}</p>

      <video controls>
        <source
          src={`http://localhost:8080/videos/stream/${data?.id}`}
          type={data?.contentType}
        />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

export default VideoDetail;
