import { format } from "date-fns";

type Video = {
  id: number;
  title: string;
  description: string;
  filename: string;
  contentType: string;
  size: number;
  uploadedAt: string;
};

export default function VideoCard({ video }: { video: Video }) {
  const date = format(new Date(video.uploadedAt), "yyyy.MM.dd");

  return (
    <div className="w-full border border-gray-200 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="h-32 bg-gray-200 flex items-center justify-center rounded-md">
        <span className="text-gray-500">{video.filename}</span>
      </div>
      <h3 className="mt-3 font-semibold text-lg text-gray-900">
        {video.title}
      </h3>
      <p className="mt-1 text-gray-600">{video.description}</p>
      <p className="mt-2 text-sm text-gray-500">
        파일 크기: {(video.size / 1024 / 1024).toFixed(2)}MB · 업로드: {date}
      </p>
    </div>
  );
}
