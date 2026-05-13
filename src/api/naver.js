import axios from "axios";

export const getNaverBookInfo = async (title) => {
  try {
    const res = await axios.get("/v1/search/book.json", {
      params: {
        query: title,
        display: 1,
      },
      headers: {
        "X-Naver-Client-Id": import.meta.env.VITE_NAVER_CLIENT_ID,
        "X-Naver-Client-Secret": import.meta.env.VITE_NAVER_CLIENT_SECRET,
      },
    });

    if (res.data.items && res.data.items.length > 0) {
      return res.data.items[0];
    }
    return null;
  } catch (error) {
    console.log("네이버에서 책을 찾을 수 없습니다.", error);
    return null;
  }
};
