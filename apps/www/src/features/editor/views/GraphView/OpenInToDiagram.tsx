import React from "react";
import styled from "styled-components";
import { getToDiagramEditorUrl, openInToDiagram } from "../../../../lib/utils/todiagramHandoff";
import useFile from "../../../../store/useFile";

const StyledLink = styled.a`
  position: absolute;
  bottom: 14px;
  left: 14px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  padding: 0 14px;
  height: 39px;
  font-size: 14px;
  font-weight: 600;
  color: #17171a;
  background: linear-gradient(135deg, #ff75b7, #fed761);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
  }
`;

export const OpenInToDiagram = () => {
  const format = useFile(state => state.format);
  const href = getToDiagramEditorUrl({ medium: "open_button", format });

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const opened = openInToDiagram({
      url: href,
      content: useFile.getState().getContents(),
      format,
    });

    // Popup blocked: let the anchor navigate normally.
    if (opened) event.preventDefault();
  };

  return (
    <StyledLink href={href} target="_blank" onClick={handleClick} title="将当前数据发送到 ToDiagram 并打开">
      在 ToDiagram 中打开
    </StyledLink>
  );
};
