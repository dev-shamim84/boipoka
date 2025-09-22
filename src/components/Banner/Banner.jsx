import { Link } from "react-router-dom";

const Banner = () => {
  return (
    <section className="py-10 ">
      <div className="container mx-auto px-10">
        <div className=" z-60 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left max-w-lg">
            <h1 className="text-2xl md:text-5xl font-bold leading-tight">
              Books to freshen up your bookshelf
            </h1>
            <Link to="/listed">
              <button className="mt-6 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition">
                View The List
              </button>{" "}
            </Link>
          </div>
          <div className="flex justify-center md:justify-end">
            <img
              src="/src/assets/images/pngwing 1.png"
              alt=""
              className="w-[300px] h-[300]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default Banner;
