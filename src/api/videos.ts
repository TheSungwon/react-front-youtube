type Video = {
  id: number;
  title: string;
  description: string;
  filename: string;
  contentType: string;
  size: number;
  uploadedAt: string;
};

export async function fetchVideos(): Promise<Video[]> {
  // 실제 API 호출이 아니므로 500ms 딜레이 후 더미 데이터 반환
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve([
          {
            id: 1,
            title: "React + TypeScript로 유튜브 클론 만들기",
            description:
              "React와 TypeScript로 만드는 실습형 유튜브 클론 프로젝트",
            filename: "react-ts-clone.mp4",
            // filePath: "/videos/react-ts-clone.mp4",
            contentType: "video/mp4",
            size: 10485760,
            uploadedAt: "2025-08-10T14:30:00",
          },
          {
            id: 2,
            title: "JavaScript 기초 강좌",
            description: "자바스크립트 기본 문법과 실습 예제",
            filename: "js-basic.mp4",
            // filePath: "/videos/js-basic.mp4",
            contentType: "video/mp4",
            size: 5242880,
            uploadedAt: "2025-08-09T09:15:00",
          },
        ]),
      500
    )
  );
}
