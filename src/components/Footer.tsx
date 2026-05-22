import React from 'react';
import '../styles/components/footer.css';

interface FooterProps {
  year?: number;
  company?: string;
}

const Footer: React.FC<FooterProps> = ({
  year = new Date().getFullYear(),
  company = 'Modern Web App',
}) => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <p>&copy; {year} {company}. All rights reserved.</p>
          <ul className="footer-links">
            <li>
              <a href="/privacy">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms">Terms of Service</a>
            </li>
            <li>
              <a href="/sitemap">Sitemap</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
