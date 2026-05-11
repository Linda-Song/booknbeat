import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { getDuckFace } from "./DuckFace";
import Text from "@components/common/Text";

const StyledChoiceButton = styled(motion.button)`
  width: 140px;
  height: 160px;
  border-radius: 30px;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  padding: 20px;
  background-color: ${({ color }) => color};
  box-shadow: 6px 6px 12px rgba(0, 0, 0, 0.1);
  position: relative;
  outline: none;
`;

const ChoiceButton = ({ label, color, onClick }) => {
  return (
    <StyledChoiceButton
      color={color}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      /* ⭐ 클릭 시: 삐죽삐죽한 물감 터짐 모양으로 변신 ⭐ */
      // whileTap={{
      //   scale: 1.2, // 팍 터지는 느낌을 위해 오히려 살짝 커짐
      //   /* 아래 borderRadius 값은 각 모서리를 아주 극단적으로 비틀어서
      //      뾰족뾰족한 물감 자국 느낌을 줍니다.
      //   */
      //   borderRadius: "20% 80% 20% 80% / 80% 20% 80% 20%",
      //   rotate: [0, -5, 5, 0], 터질 때 살짝 흔들리는 효과 추가
      //   transition: { duration: 0.1 },
      // }}
    >
      <motion.div
        style={{ width: "70%" }}
        whileTap={{ scale: 0.8, rotate: -10 }} // 얼굴도 같이 찌그러짐
      >
        {getDuckFace(label)}
      </motion.div>

      <Text size="t6" $bold>
        {label}
      </Text>
    </StyledChoiceButton>
  );
};
export default ChoiceButton;
