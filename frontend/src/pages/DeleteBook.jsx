// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useSnackbar } from "notistack";

const DeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();
  const handleDeleteBook = () => {
    setLoading(true);
    axios
      .delete(`http://localhost:5555/books/${id}`)
      .then(() => {
        setLoading(false);
        enqueueSnackbar("Book Deleted Successfully", { variant: "success" });
        navigate("/");
      })
      .catch((error) => {
        setLoading(false);
        // alert("An error happened, Please check console!");
        enqueueSnackbar("Error", { variant: "error" });
        console.log(error);
      });
  };
  return (
    <div className="page-shell">
      <div className="content-shell">
        <BackButton />
        <div className="page-header mt-6">
          <div>
            <p className="page-kicker">Remove Inventory</p>
            <h1 className="page-title">Delete Book</h1>
          </div>
        </div>
        {loading ? <Spinner /> : ""}
        <div className="form-panel text-center">
          <h3 className="text-2xl font-bold text-slate-900">Are you sure?</h3>
          <p className="mt-2 text-slate-500">
            This book will be permanently removed from the list.
          </p>
          <button className="danger-button" onClick={handleDeleteBook}>
            Yes
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteBook;
