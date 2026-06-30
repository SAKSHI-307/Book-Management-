// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";

const ShowBook = () => {
  const [book, setBooks] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    axios
      .get(`http://localhost:5555/books/${id}`)
      .then((response) => {
        setBooks(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  return (
    <div className="page-shell">
      <div className="content-shell">
        <BackButton />
        <div className="page-header mt-6">
          <div>
            <p className="page-kicker">Book Details</p>
            <h1 className="page-title">Show Book</h1>
          </div>
        </div>
        {loading ? (
          <Spinner />
        ) : (
          <div className="detail-panel">
            <div className="detail-row">
              <span className="detail-label">Id</span>
              <span className="detail-value">{book._id}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Title</span>
              <span className="detail-value text-xl font-bold">
                {book.title}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Author</span>
              <span className="detail-value">{book.author}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Publish Year</span>
              <span className="detail-value">{book.publishYear}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Create Time</span>
              <span className="detail-value">
                {new Date(book.createdAt).toString()}
              </span>
            </div>
            <div className="detail-row border-b-0">
              <span className="detail-label">Last Update Time</span>
              <span className="detail-value">
                {new Date(book.updateAt).toString()}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowBook;
