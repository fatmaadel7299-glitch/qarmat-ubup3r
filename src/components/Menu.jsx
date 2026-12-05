import React from 'react';

function Menu() {
  return (
    <div className="container">
      <h2>المنيو</h2>
      <div className="menu">
        <div className="menu-item">
          <h3>وجبة الدجاج</h3>
          <p>دجاج مشوي مع أرز و خضار</p>
          <p>السعر: 50 ريال</p>
        </div>
        <div className="menu-item">
          <h3>وجبة اللحم</h3>
          <p>لحم مشوي مع أرز و خضار</p>
          <p>السعر: 60 ريال</p>
        </div>
        <div className="menu-item">
          <h3>وجبة السمك</h3>
          <p>سمك مشوي مع أرز و خضار</p>
          <p>السعر: 55 ريال</p>
        </div>
      </div>
    </div>
  );
}

export default Menu;
