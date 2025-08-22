import { useState } from 'react'

import './App.css'
import { useEffect } from 'react';

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [releaseYear, setReleaseYear] = useState(0);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try{
      const response = await fetch('http://127.0.0.1:8000/api/books/')
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  }

  const addBook = async () => {
    const bookData = { 
      title, 
      release_year: releaseYear };
      try{
      const response = await fetch('http://127.0.0.1:8000/api/books/create/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookData),
      })
      const data = await response.json();
      setBooks((prevBooks) => [...prevBooks, data]);
    } catch (error) {
      console.error("Error adding book:", error);
    }

  }

  const updateTitle = async (pk, release_year) => {
    const bookData = { 
      title: newTitle, 
      release_year};
      try{
      const response = await fetch(`http://127.0.0.1:8000/api/books/${pk}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookData),
      })
      const data = await response.json();
      setBooks((prevBooks) => 
        prevBooks.map((book) => {
          if (book.id === pk){
            return data;
          } else {
            return book;}
        }))  
    } catch (error) {
      console.log("Error adding book:", error);
    }

  }

  const deleteBook = async (pk) => {
    try{
      const response = await fetch(`http://127.0.0.1:8000/api/books/${pk}/`, {
        method: 'DELETE',       
      });

      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== pk));
    } catch (error) {
      console.error("Error deleting book:", error);
    }}
  return (
    <>
      <h1>Book Website</h1>
      <div>
        <input type="text" placeholder="Search for books..." onChange={(e) => setTitle(e.target.value)}/>
        <input type="number" placeholder="Release year" onChange={(e) => setReleaseYear(e.target.value)}/>
        <button onClick={addBook}>Add book</button>
      </div>
      {books.map((book) => (
        <div>
          <p>Title: {book.title}</p>
          <p>Release year: {book.release_year}</p>
          <input type="text" placeholder='New Title' onChange={(e) => setNewTitle(e.target.value)}/>
          <button onClick={() => updateTitle(book.id, book.release_year)}>Change Title</button>
          <button onClick={() => deleteBook(book.id)}>Delete</button>
        </div>
      ))}
    </>
  )
}

export default App
