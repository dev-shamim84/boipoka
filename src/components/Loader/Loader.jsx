import { HashLoader } from "react-spinners";

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <HashLoader color="#16a34a" size={60} />
    </div>
  );
};

export default Loader;
