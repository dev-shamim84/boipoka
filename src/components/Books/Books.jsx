import { useEffect, useState } from "react";
import Loader from "../Loader/Loader";
import Book from "../Book/Book";
const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("booksData.json")
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      });
  }, []);
  if (loading) return <Loader />;
  return (
    <div className="container mx-auto ">
      <h2 className=" text-xl md:text-[48px] text-center font-bold">Books</h2>
      <div className="my-5 grid md:grid-cols-2 lg:grid-cols-3 gap-4 ">
        {books.map((book) => (
          <Book key={book.bookId} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Books;
