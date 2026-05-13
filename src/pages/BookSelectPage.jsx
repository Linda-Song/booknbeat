import React, { useState } from "react";
import { getBooknBeatRecommendation } from "../api/gemini";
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

    
    try {
      // 1. Calling Gemini
      const aiResult = await getBooknBeatRecommendation(mood, need, userInput);
      // 2. Calling Naver 
      const naverData = await getNaverBookInfo(aiResult.book.serachTitle);
      if(naverData) {

      }

      setRecommendation({
        ...aiResult.book,
        book: {
          title: naverData.title.replace(/<[^>]*>?/gm, ''),
          author: naverData.author,
          image: naverData.image,
        },       
      });
    }else {
      setRecommendation()
    } 
    
    
    catch (error) {
      console.error("추천을 가져오는데 실패했어요:", error);
    } finally {
      setLoading(false);
    }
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
