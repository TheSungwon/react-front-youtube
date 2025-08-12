import { create } from "zustand";

// 1. 상태 타입 정의
type UserState = {
  user: { id: number; name: string } | null; // 사용자 정보 (로그인 시 객체, 로그아웃 시 null)
  login: (user: UserState["user"]) => void; // 로그인 액션
  logout: () => void; // 로그아웃 액션
};

// 2. Zustand 스토어 생성
export const useUserStore = create<UserState>((set) => ({
  user: null, // 초기 상태: 로그아웃 상태
  login: (user) => set({ user }), // 상태 업데이트: 로그인 시 사용자 정보 저장
  logout: () => set({ user: null }), // 상태 업데이트: 로그아웃 시 null로 초기화
}));
