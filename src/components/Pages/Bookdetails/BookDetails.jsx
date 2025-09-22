import { FiArrowLeft } from "react-icons/fi";
import { useLoaderData, useNavigate, useParams } from "react-router-dom";
import { addToReadList, addToWishList } from "../../Utility/AddtoDb.js";
const BookDetails = () => {
  const { bookId } = useParams();
  const id = parseInt(bookId);
  const data = useLoaderData();
  const navigate = useNavigate();
  const book = data.find((book) => book.bookId === id);
  const handleMarkAsRead = (id) => {
    addToReadList(id);
  };
  const handleAddToWish = (id) => {
    addToWishList(id);
  };
  // destructure
  const {
    publisher,
    bookName,
    yearOfPublishing,
    image,
    review,
    author,
    rating,
    category,
    tags,
    totalPages,
  } = book;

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
      <article className=" mb-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900 md:p-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[300px,1fr]">
          <div className="flex items-start justify-center">
            <img src={image} alt={bookName} className="w-[500px]" />
          </div>
          <div className="space-y-3">
            <header className="space-y-1">
              <h2 className="text-xl font-semibold leading-tight text-gray-900 dark:text-gray-100">
                {bookName}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                By:{" "}
                <span className="font-medium text-gray-700 dark:text-gray-200">
                  {author}
                </span>
              </p>
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                {category}
              </p>
            </header>
            <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
              {review}
            </p>
            {tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {tags.map((t, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 dark:border-gray-700 dark:text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
            <dl className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4 text-sm dark:bg-gray-800/60 md:grid-cols-4">
              <div>
                <dt className="text-gray-500 dark:text-gray-400">Year</dt>
                <dd className="font-semibold text-gray-800 dark:text-gray-200">
                  {yearOfPublishing}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500 dark:text-gray-400">Publisher</dt>
                <dd className="font-semibold text-gray-800 dark:text-gray-200">
                  {publisher}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500 dark:text-gray-400">Pages</dt>
                <dd className="font-semibold text-gray-800 dark:text-gray-200">
                  {totalPages}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500 dark:text-gray-400">Rating</dt>
                <dd className="font-semibold text-gray-800 dark:text-gray-200">
                  {rating}
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => handleMarkAsRead(bookId)}
                className="inline-flex min-w-24 items-center justify-center rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 active:scale-[.98] dark:bg-gray-100 dark:text-gray-900"
              >
                Mark as Read
              </button>
              <button
                onClick={() => handleAddToWish(bookId)}
                className="inline-flex min-w-24 items-center justify-center rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 active:scale-[.98] dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                Add To Wishlist
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
export default BookDetails;
