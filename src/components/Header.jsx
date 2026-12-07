import React from 'react';
import '../styles/Header.css';

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand">
          <img
            src={`${import.meta.env.BASE_URL}prime-mark.svg`}
            alt="Prime Ecommerce logo"
            className="site-header__logo"
            width="36"
            height="36"
          />
          <div className="site-header__title-group">
            <span className="site-header__brand-name">Prime Ecommerce</span>
            <span className="site-header__divider" aria-hidden="true">/</span>
            <span className="site-header__console-name">Sales Console</span>
          </div>
        </div>
        <p className="site-header__meta">
          Prime Ecommerce Store India · Internal Operations
        </p>
      </div>
    </header>
  );
}
