import HomePage from "./components/Pages/HomePage.jsx";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./components/Layout/Root.jsx";
import DashBoard from "./components/Dashboard/DashBoard.jsx";
import ErrorPage from "./components/Errorpage/ErrorPage.jsx";
import BookDetails from "./components/Pages/Bookdetails/BookDetails.jsx";
import ListBooks from "./components/Pages/Listbooks/ListBooks.jsx";
import { ToastContainer } from "react-toastify";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <HomePage></HomePage>,
      },
      {
        path: "listed",
        element: <ListBooks></ListBooks>,
        loader: () => fetch("/booksData.json"),
      },
      {
        path: "book/:bookId",
        element: <BookDetails></BookDetails>,
        loader: () => fetch("/booksData.json"),
      },

      {
        path: "dashboard",
        element: <DashBoard></DashBoard>,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
    <ToastContainer />
  </StrictMode>
);
