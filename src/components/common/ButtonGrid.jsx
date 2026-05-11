import React from "react";
import styled from "styled-components";

const ButtonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 40px;
  max-width: 800px;
  margin: 0 auto;
`;

const StyledGrid = ({ children }) => {
  return <ButtonGrid>{children}</ButtonGrid>;
};

export default StyledGrid;
