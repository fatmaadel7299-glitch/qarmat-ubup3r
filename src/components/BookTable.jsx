import React, { useState } from 'react';

function BookTable() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('حجز طاولة:', name, phone, date, time);
  };

  return (
    <div className="container">
      <h2>احجز طاولة</h2>
      <form className="book-table" onSubmit={handleSubmit}>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="الاسم" />
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="رقم الهاتف" />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} placeholder="التاريخ" />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} placeholder="الوقت" />
        <button type="submit">احجز</button>
      </form>
    </div>
  );
}

export default BookTable;
