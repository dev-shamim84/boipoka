import { IoIosStarOutline } from "react-icons/io";
import { Link } from "react-router-dom";
const Book = ({ book }) => {
  // console.log(book);
  const { bookId, bookName, image, author, rating, category, tags } = book;
  return (
    <div className="  flex flex-col ">
      <div className=" h-full bg-base-100 mt-5 shadow-md p-6 rounded-md">
        <div>
          <figure className="bg-base-300 rounded-2xl p-8">
            <img
              className="h-[400px] w-[400px] mx-auto"
              src={image}
              alt={bookName}
            />
          </figure>
        </div>
        <div className=" mt-2 font-semibold flex gap-6 text-[14px] text-green-700 ml-[25px]">
          <span className="bg-green-100 px-4 py-2 rounded-sm ">{tags[0]}</span>
          <span className="bg-green-100 px-4 py-2 rounded-sm ">{tags[1]}</span>
        </div>
        <div className="card-body">
          <h2 className="card-title flex-grow font-semibold text-[25px]">
            {bookName}
            <div className="badge badge-secondary">NEW</div>
          </h2>
          <div>{/* <p className="text-[13px] text-left">{review}</p> */}</div>
          <div>
            <p className="text-[16px] font-semibold text-[#665f5f]">
              By: {author}
            </p>
          </div>
          <div className="border-t-2 border-dashed"></div>
          <div className="flex justify-between items-center">
            <div>
              <span>{category}</span>
            </div>
            <div>
              <span className="flex gap-1 items-center">
                {rating} <IoIosStarOutline />;
              </span>
            </div>
          </div>
          <div className="card-actions justify-end">
            <Link
              to={`/book/${bookId}`}
              className="px-4 py-2 bg-base-300 shadow-sm"
            >
              Book Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Book;
