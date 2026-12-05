import React, { useState } from 'react';
import Menu from './components/Menu';
import BookTable from './components/BookTable';
import Header from './components/Header';

function App() {
  const [currentPage, setCurrentPage] = useState('menu');

  return (
    <div>
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'menu' ? <Menu /> : <BookTable />}
    </div>
  );
}

export default App;
