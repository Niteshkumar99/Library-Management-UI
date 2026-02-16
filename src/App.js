import React, { useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "DSA", author: "Nitesh" },
    { id: 2, title: "React", author: "Code" }
  ]);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const addBook = (e) => {
    e.preventDefault();
    if (!title || !author) return;

    const newBook = {
      id: Date.now(),
      title,
      author
    };

    setBooks([...books, newBook]);
    setTitle("");
    setAuthor("");
  };

  const removeBook = (id) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>📚 Library</h1>

      <input
        placeholder="Search book"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <form onSubmit={addBook}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <button>Add</button>
      </form>

      <ul>
        {filteredBooks.map((b) => (
          <li key={b.id}>
            {b.title} - {b.author}
            <button onClick={() => removeBook(b.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
