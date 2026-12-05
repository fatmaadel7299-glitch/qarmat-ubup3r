import React from 'react';

function Header({ currentPage, setCurrentPage }) {
  return (
    <div className="header">
      <ul>
        <li onClick={() => setCurrentPage('menu')}>المنيو</li>
        <li onClick={() => setCurrentPage('bookTable')}>احجز طاولة</li>
      </ul>
    </div>
  );
}

export default Header;
