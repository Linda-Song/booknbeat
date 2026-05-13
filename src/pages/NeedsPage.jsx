import React from "react";
import styled from "styled-components";
import { colors } from "../styles/colors";
import Text from "../components/common/Text";
import ChoiceButton from "../components/ChoiceButton/ChoiceButton";
import { useUserSelectStore } from "../store/useUserSelectStore";
import StyledGrid from "../components/common/ButtonGrid";
import { useNavigate } from "react-router-dom";

const NeedsPage = () => {
  const navigate = useNavigate();
  const setNeed = useUserSelectStore((state) => state.setNeed);
  const userSelectClick = (needsName) => {
    setNeed(needsName);
    navigate("/recommendation");
    console.log("선택된 니즈는:", needsName);
  };
  return (
    <div>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <Text size="t1" $bold>
          당신의 Needs는 무엇입니까?
        </Text>
        <br />
        <Text size="t5" color="gray300">
          지금 린다님의 마음을 대변하는 카드를 골라주세요.
        </Text>
      </div>

      <StyledGrid>
        {/* 3. colors.emotion 객체를 돌면서 16개 오리를 자동으로 생성합니다 */}
        {Object.entries(colors.needs).map(([needsName, needsColor]) => (
          <ChoiceButton
            key={needsName}
            label={needsName}
            color={needsColor}
            onClick={() => userSelectClick(needsName)}
          />
        ))}
      </StyledGrid>
    </div>
  );
};

export default NeedsPage;
