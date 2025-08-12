import React from "react";

//컴포넌트에 전달한 props(속성) 타입 정의
type ButtonProps = {
  label: string; //버튼 안에 표시되는 텍스트
  onClick?: () => void; //버튼을 눌렀을 때 실행되는 함수
};

//함수형 컴포넌트 선언
const Button = ({ label, onClick }: ButtonProps) => {
  return (
    <button
      className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
