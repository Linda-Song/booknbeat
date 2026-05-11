import React from "react";

import { colors } from "../styles/colors";
import Text from "../components/common/Text";
import ChoiceButton from "../components/ChoiceButton/ChoiceButton";
import { useNavigate } from "react-router-dom";
import { useUserSelectStore } from "../store/useUserSelectStore";
import StyledGrid from "../components/common/ButtonGrid";

const HomePage = () => {
  const navigate = useNavigate();
  const setMood = useUserSelectStore((state) => state.setMood);
  const userSelectClick = (moodName) => {
    setMood(moodName);
    navigate("/needs");
    console.log("선택된 무드는:", moodName);
  };
  return (
    <div>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <Text size="t1" $bold>
          오늘의 감정 오리
        </Text>
        <br />
        <Text size="t5" color="gray300">
          지금 린다님의 마음을 대변하는 오리를 골라주세요.
        </Text>
      </div>

      <StyledGrid>
        {/* 3. colors.emotion 객체를 돌면서 16개 오리를 자동으로 생성합니다 */}
        {Object.entries(colors.emotion).map(([moodName, moodColor]) => (
          <ChoiceButton
            key={moodName}
            label={moodName}
            color={moodColor}
            onClick={() => userSelectClick(moodName)}
          />
        ))}
      </StyledGrid>
    </div>
  );
};

export default HomePage;
