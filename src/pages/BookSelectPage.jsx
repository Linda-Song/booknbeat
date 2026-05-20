import React, { useState } from "react";
import { getAiRecommendation } from "../api/gemini";
import { getNaverBookInfo } from "../api/naver";
import { useUserSelectStore } from "../store/useUserSelectStore";

const BookSelectPage = () => {
  const { mood, need } = useUserSelectStore();
  const [userInput, setUserInput] = useState(""); // 사용자의 추가 이야기 저장
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);

  // 버튼을 눌렀을 때만 API 호출
  const handleGetRecommendation = async () => {
    if (!userInput.trim()) {
      alert("오늘의 이야기를 들려주세요! (최대 300자)");
      return;
    }
    setLoading(true);

    let retryCount = 0;
    const maxRetries = 3; // 최대 3번까지 뒤에서 몰래 재시도
    let isSuccess = false;

    // 성공하거나, 3번 다 실패할 때까지 반복 수행
    while (retryCount < maxRetries && !isSuccess) {
      try {
        // 1. Calling Gemini
        const aiResult = await getAiRecommendation(mood, need, userInput);
        console.log("제미나이가 보내준 실제 데이터 구조:", aiResult);

        // 2. Calling Naver (오타 변수명 serachTitle 유지)
        const naverData = await getNaverBookInfo(aiResult.book.title);

        if (naverData) {
          // ✅ 진짜 책을 찾았을 때만 세팅하고 루프를 끝냅니다!
          setRecommendation({
            ...aiResult,
            book: {
              ...aiResult.book,
              title: naverData.title.replace(/<[^>]*>?/gm, ""),
              author: naverData.author,
              image: naverData.image,
            },
          });
          isSuccess = true;
        } else {
          // 🤫 네이버에 없음 (환각 발생): 사용자 몰래 카운트만 올리고 다시 루프를 돕니다.
          console.warn(
            `[환각 방지 시스템] 가짜 책 발견: ${aiResult.book.title}. 재시도 합니다.`,
          );
          retryCount++;
        }
      } catch (error) {
        console.error("추천을 가져오는데 실패했어요:", error);
        break; // 에러가 나면 루프 탈출
      }
    }

    // 🚨 만약 3번 다 돌았는데도 AI가 계속 환각을 일으키면?
    // 안전장치(Fallback)로 린다님이 지정한 언제나 위로가 되는 진짜 스테디셀러 하나를 강제로 매칭해 줍니다.
    if (!isSuccess) {
      setRecommendation({
        comment:
          "마음이 복잡할 때 언제 읽어도 따뜻한 위로가 되어주는 책과 음악을 준비했어요.",
        book: {
          title: "불편한 편의점",
          author: "김호연",
          image:
            "https://shopping-phinf.pstatic.net/main_3244141/32441417522.20230919104033.jpg", // 예시 주소
          description: "지친 하루를 달래주는 따뜻한 우리들의 이야기",
        },
        music: {
          title: "한 페이지가 될 수 있게",
          artist: "DAY6 (데이식스)",
          description: "다시 힘차게 시작할 수 있는 에너지를 주는 곡입니다.",
        },
      });
    }

    setLoading(false); // 로딩 끝
  };
  return (
    <div
      style={{
        padding: "20px",
        lineHeight: "1.6",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <h2>✨ Book & Beat Recommendation</h2>

      <div
        style={{
          marginBottom: "20px",
          backgroundColor: "#f9f9f9",
          padding: "15px",
          borderRadius: "10px",
        }}
      >
        <p>
          현재 린다님의 선택: <strong>{mood}</strong> 한 기분,{" "}
          <strong>{need}</strong> 가 필요함
        </p>

        {/* 입력창 추가 */}
        <textarea
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="지금 어떤 상황인가요? 300자 이내로 자유롭게 적어주세요."
          maxLength={300}
          style={{
            width: "100%",
            height: "100px",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            marginBottom: "10px",
            resize: "none",
          }}
        />
        <div style={{ textAlign: "right", fontSize: "0.8rem", color: "#888" }}>
          {userInput.length} / 300
        </div>

        <button
          onClick={handleGetRecommendation}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: loading ? "#ccc" : "#4A90E2",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {loading ? "추천 리스트를 만드는 중..." : "맞춤 추천 받기"}
        </button>
      </div>

      <hr />

      {/* 결과 화면 */}
      {recommendation ? (
        <div style={{ marginTop: "20px" }}>
          <p style={{ fontSize: "1.1rem", color: "#444", fontStyle: "italic" }}>
            "{recommendation.comment}"
          </p>

          <div
            style={{
              marginTop: "20px",
              borderLeft: "4px solid #4A90E2",
              paddingLeft: "15px",
            }}
          >
            <h3>📚 추천 도서: {recommendation.book.title}</h3>
            <p>
              <strong>저자:</strong> {recommendation.book.author}
            </p>
            <p>{recommendation.book.description}</p>
          </div>

          <div
            style={{
              marginTop: "20px",
              borderLeft: "4px solid #F5A623",
              paddingLeft: "15px",
            }}
          >
            <h3>🎵 추천 음악: {recommendation.music.title}</h3>
            <p>
              <strong>아티스트:</strong> {recommendation.music.artist}
            </p>
            <p>{recommendation.music.description}</p>
          </div>
        </div>
      ) : (
        !loading && (
          <p style={{ textAlign: "center", color: "#999" }}>
            위의 입력창에 이야기를 적고 버튼을 눌러보세요!
          </p>
        )
      )}
    </div>
  );
};

export default BookSelectPage;
