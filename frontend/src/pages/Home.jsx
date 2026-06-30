// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "../components/Spinner";
import { Link } from "react-router-dom";
import { MdOutlineAddBox } from "react-icons/md";
import BooksTable from "../components/home/BooksTable";
import BooksCard from "../components/home/BooksCard";
import { useSnackbar } from "notistack";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState("table");
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5555/books")
      .then((response) => {
        setBooks(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        enqueueSnackbar("Error", { variant: "error" });
        setLoading(false);
      });
  }, []);
  return (
    <div className="page-shell">
      <div className="content-shell">
        <div className="mb-6 flex justify-center">
          <div className="view-toggle">
            <button
              className={`toggle-button ${
                showType === "table" ? "toggle-button-active" : ""
              }`}
              onClick={() => setShowType("table")}
            >
              Table
            </button>
            <button
              className={`toggle-button ${
                showType === "card" ? "toggle-button-active" : ""
              }`}
              onClick={() => setShowType("card")}
            >
              Card
            </button>
          </div>
        </div>
        <div className="page-header">
          <div>
            <p className="page-kicker">Bookstore Dashboard</p>
            <h1 className="page-title">Books List</h1>
          </div>
          <Link to="/books/create">
            <MdOutlineAddBox className="text-5xl text-slate-900 hover:-translate-y-0.5 hover:text-teal-700" />
          </Link>
        </div>
        {loading ? (
          <Spinner />
        ) : showType === "table" ? (
          <BooksTable books={books} />
        ) : (
          <BooksCard books={books} />
        )}
      </div>
    </div>
  );
};

export default Home;
