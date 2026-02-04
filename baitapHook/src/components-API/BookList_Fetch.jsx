import React, { useState, useEffect } from 'react';

function BookList() {
  const API_URL = 'https://698311209c3efeb892a4457f.mockapi.io/books'; 

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState(''); 

  const fetchBooks = async () => {
    setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      setBooks(data);
      setLoading(false);

  };
  const handleAddBook = async () => {
    if (!title) return alert("Vui lòng nhập tên sách!");

    try {
      const response = await fetch(API_URL, {
        method: 'POST', 
        headers: {
          'Content-Type': 'application/json', 
        },
        body: JSON.stringify({ title: title }) 
      });

      if (response.ok) {
        fetchBooks();
        setTitle(''); 
      }
    } catch (error) {
      console.error("Lỗi thêm sách:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn chắc chắn muốn xóa?")) {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            fetchBooks(); 
        } catch (error) {
            console.error("Lỗi xóa:", error);
        }
    }
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div >
      <h3>Quản lý Sách (MockAPI)</h3>

      <div>
        <input 
          type="text" 
          placeholder="Nhập tên sách..." 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
        />
        <button onClick={handleAddBook} >
          Thêm
        </button>
      </div>

      {loading ? <p>Đang tải dữ liệu...</p> : (
        <ul>
          {books.map((book) => (
            <li key={book.id} >
              <span>📖 {book.title}</span>
              <button 
                onClick={() => handleDelete(book.id)}
                
              >
                Xóa
              </button>
            </li>
          ))}
          {books.length === 0 && <p >Chưa có cuốn sách nào.</p>}
        </ul>
      )}
    </div>
  );
}

export default BookList;