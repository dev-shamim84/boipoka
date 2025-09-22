import { useEffect, useState } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredReadList, getStorWishList } from "../../Utility/AddtoDb";
import ReadBook from "../../Readbook/ReadBook";
import { FiArrowLeft } from "react-icons/fi";
const ListBooks = () => {
  const [readBook, setReadBook] = useState([]);
  const [wishList, setWishList] = useState([]);
  const [sort, setSort] = useState("");
  const allBooks = useLoaderData();
  const navigate = useNavigate();
  // get data for Readlist
  useEffect(() => {
    const storRedData = getStoredReadList();
    const storReadListInt = storRedData.map((id) => parseInt(id));
    const storBookList = allBooks.filter((book) =>
      storReadListInt.includes(book.bookId)
    );
    setReadBook(storBookList);
  }, [allBooks]);
  // remove funtion for Readlist
  const handleRedRemove = (id) => {
    console.log("Remove item from readlist");
    const remove = readBook.filter((book) => book.bookId !== id);
    // localStorage.setItem("read-list", JSON.stringify(remove));
    // const remove = removeReadList(bookId);
    setReadBook(remove);
  };
  // get data for Wishlist
  useEffect(() => {
    const storData = getStorWishList();
    const wishInt = storData.map((id) => parseInt(id));
    const storWishList = allBooks.filter((book) =>
      wishInt.includes(book.bookId)
    );
    setWishList(storWishList);
  }, [allBooks]);
  const handleSort = (sortType) => {
    setSort(sortType);
    // sort functionality
    if (sortType === "No of Pages") {
      const sortlist = [...readBook].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadBook(sortlist);
    }

    if (sortType === "Ratings") {
      const sortlist = [...readBook].sort((a, b) => a.rating - b.rating);
      setReadBook(sortlist);
    }
  };

  return (
    <div className="container mx-auto px-4">
      <div>
        <button
          onClick={() => navigate("/")}
          className="my-4 inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          <FiArrowLeft className="text-lg" />
        </button>
      </div>
      <h2 className="sm:text-xl md:text-2xl text-center font-semibold my-4">
        Listed Books
      </h2>
      <div className="  flex flex-col justify-center items-center my-4 ">
        <div className="dropdown ">
          <div
            tabIndex={0}
            role="button"
            className="btn m-1 px-4 text-[#f4f4f4] bg-[#ad6da4]"
          >
            {sort ? `Sort By ${sort}` : "Sort By"}
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li onClick={() => handleSort("Ratings")}>
              <a>Ratings</a>
            </li>
            <li onClick={() => handleSort("No of Pages")}>
              <a>No of Pages</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="my-5">
        <Tabs>
          <TabList className={`font-bold`}>
            <Tab>Read List</Tab>
            <Tab>Wish List</Tab>
          </TabList>

          <TabPanel>
            <h2 className=" sm:text-xl md:text-2xl my-2">
              Books I Read {readBook.length}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
              {readBook.map((book) => (
                <ReadBook
                  key={book.bookId}
                  book={book}
                  handleRedRemove={handleRedRemove}
                ></ReadBook>
              ))}
            </div>
          </TabPanel>
          <TabPanel>
            <h2 className="sm:text-xl md:text-2xl my-2">My Wish List </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 mb-5">
              {wishList.map((book) => (
                <ReadBook key={book.bookId} book={book}></ReadBook>
              ))}
            </div>
          </TabPanel>
        </Tabs>
      </div>
    </div>
  );
};
export default ListBooks;
