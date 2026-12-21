import React from "react";
import styled from "styled-components";

const FooterSection = styled.footer`
  padding: 2rem 1.5rem;
  text-align: center;
  border-top: 1px solid var(--border);

  p {
    font-size: 0.85rem;
    color: var(--text-faint);
  }
`;

const Footer = () => (
  <FooterSection>
    <p>© 2025 Tala Osman. Built with React.</p>
  </FooterSection>
);

export default Footer;
