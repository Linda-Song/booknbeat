import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  generationConfig: {
    responseMimeType: "application/json",
  },
});

/**
 * 책과 음악 추천을 가져오는 함수
 * @param {string} mood - 사용자가 선택한 감정
 * @param {string} need - 사용자가 선택한 니즈
 */
// 2. 함수의 인자 이름을 need로 통일하고, 화살표 함수 문법 => { 를 확인하세요.
export const getBooknBeatRecommendation = async (mood, need, userInput) => {
  try {
    const prompt = `
      너는 다정한 문학 큐레이터이자 음악 치료사야. 
      아래 정보를 바탕으로 린다님에게 완벽한 '독서 시간'을 선물해줘.

      [사용자 정보]
      - 기분: ${mood}
      - 니즈: ${need}
      - 현재 상황: ${userInput}

      [추천 규칙: 매번 새로운 느낌을 줄 것]
      1. 도서 추천: 
         - 너무 뻔한 베스트셀러만 반복하지 말 것.
         - 한국 문학뿐만 아니라 세계 문학, 에세이, 인문학 등 장르를 폭넓게 고려할 것.
         - '오늘의 상황'과 가장 연결고리가 깊은 숨은 명작이나 최신 화제작을 우선순위에 둘 것.
         - 절판된 책은 추천하지 않을 것.
         - 5년 안에 나온 책 먼저 추천
         - 교보문고, 아마존에 검색이 되지 않는 책은 추천하지 말것.
      
      2. 음악 추천:
         - 흔한 클래식보다는 '북카페 앰비언트', '시티팝 연주곡', '포크 기타', '자연의 소리가 섞인 로파이' 등 테마가 확실한 플레이리스트를 제안할 것.
         - 가사가 없어야 한다는 원칙은 고수할 것.
         - 반드시 스포티파이(Spotify)나 유튜브에 검색했을 때 바로 나오는 '정확한 플레이리스트 제목'이나 '앨범명'을 제공할 것.
         - 가사 없는(Instrumental) 음악이어야 하며, 독서 몰입을 돕는 장르(Lo-fi, Jazz, Ambient, Classical)여야 함.
         - 아티스트명도 정확히 기재할 것 (여러 명일 경우 대표 아티스트 하나만).
    

      3. 창의성:
         - 매번 똑같은 답변을 피하기 위해, 사용자의 '현재 상황'에서 아주 작은 키워드 하나라도 포착하여 그것과 관련된 독특한 추천 이유를 만들어낼 것.
      [답변 규칙]
      - 아주 다정하고 섬세한 말투로 공감해줄 것.
      - 다정하지만 간결하게 답변할 것.
      - 반드시 아래 JSON 형식으로만 답변할 것.

      {
        "comment": "상황에 대한 깊은 공감과 다정한 인사말",
        "book": {
          "title": "책 제목",
          "author": "작가 이름",
          "category": "베스트셀러/스테디셀러 구분",
          "description": "이 상황에 이 책이 필요한 이유 (따뜻한 문체로)"
        },
        "music": {
          "title": "플레이리스트 제목 또는 대표 앨범명",
          "artist": "아티스트 이름",
          "description": "이 음악이 독서 몰입에 어떻게 도움이 되는지 설명"
        }
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini API 호출 중 오류 발생:", error);
    return {
      comment: "잠시 연결이 원활하지 않으니 잠시만 기다려 주세요.",
      book: {
        title: "포근한 책",
        author: "작가",
        description: "대기 중입니다.",
      },
      music: {
        title: "조용한 음악",
        artist: "아티스트",
        description: "대기 중입니다.",
      },
    };
  }
};
