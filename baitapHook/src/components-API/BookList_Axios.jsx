import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AxiosBookList() {
  const API_URL = 'https://698311209c3efeb892a4457f.mockapi.io/books'; 

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setBooks(response.data); 
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async () => {
    if (!title) return;

    try {
      await axios.post(API_URL, { title: title });
      fetchBooks();
      setTitle('');
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Confirm delete?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchBooks();
      } catch (error) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div>
      <h3>Quản lý Sách (Axios)</h3>

      <div>
        <input 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tên sách..." 
        />
        <button onClick={handleAddBook}>
          Thêm
        </button>
      </div>

      {loading ? <p>Loading...</p> : (
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              <span>{book.title}</span>
              <button onClick={() => handleDelete(book.id)}>
                Xóa
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AxiosBookList;