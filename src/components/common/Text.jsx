import styled from "styled-components";
import { typography } from "@styles/typography";

const Text = styled.span`
  ${({ size }) => typography[size || "t5"]};
  display: ${({ display }) => display || "inline-block"};
  text-align: ${({ textAlign }) => textAlign || "left"};
  color: ${({ color, theme }) =>
    theme.colors.emotion[color] ||
    theme.colors.needs[color] ||
    theme.colors.basic[color] ||
    theme.colors.basic.black};
  font-weight: ${({ $bold, fontWeight }) => ($bold ? "bold" : fontWeight)};
`;

export default Text;
