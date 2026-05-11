// src/components/Ducks/DuckFace.jsx
import React from "react";

// SVG를 활용하면 선명하고 가볍게 표정을 만들 수 있습니다.
const HappyFace = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* 눈 (^ ^) */}
    <path
      d="M25 40C30 35 35 35 40 40"
      stroke="black"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M60 40C65 35 70 35 75 40"
      stroke="black"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* 입 (U) */}
    <path
      d="M30 65C40 75 60 75 70 65"
      stroke="black"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);

const TiredFace = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* 눈 (ㅡ ㅡ) */}
    <line
      x1="25"
      y1="40"
      x2="40"
      y2="40"
      stroke="black"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <line
      x1="60"
      y1="40"
      x2="75"
      y2="40"
      stroke="black"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* 입 (ㅅ) */}
    <path
      d="M40 70C45 65 55 65 60 70"
      stroke="black"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);
const ProudFace = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* 눈 (눈동자 반짝임) */}
    <circle cx="35" cy="40" r="8" fill="black" />
    <circle cx="65" cy="40" r="8" fill="black" />
    {/* 눈 속 반짝임 */}
    <circle cx="38" cy="37" r="3" fill="white" />
    <circle cx="68" cy="37" r="3" fill="white" />
    {/* 입 (한쪽만 올라간 미소) */}
    <path
      d="M40 65C45 60 55 60 65 65"
      stroke="black"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);
const SadFace = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* 눈 (눈물 고임) */}
    <circle cx="35" cy="40" r="8" fill="black" />
    <circle cx="65" cy="40" r="8" fill="black" />
    {/* 눈물 방울 (물방울 모양) */}
    <path
      d="M35 50C35 55 33 60 30 60C27 60 25 55 25 50C25 45 27 40 30 40C33 40 35 45 35 50Z"
      fill="#2196F3"
    />
    {/* 입 (우는 모양) */}
    <path
      d="M30 75C40 65 60 65 70 75"
      stroke="black"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);
// 감정에 따라 얼굴을 돌려주는 만능 함수
export const getDuckFace = (mood) => {
  switch (mood) {
    case "happy":
      return <HappyFace />;
    case "tired":
      return <TiredFace />;
    case "proud":
      return <ProudFace />;
    case "sad":
      return <SadFace />;
    // 여기에 lonely, anxious 등 16개를 추가하시면 됩니다!
    default:
      return null;
  }
};
