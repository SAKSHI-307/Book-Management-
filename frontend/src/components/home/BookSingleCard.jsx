import { Link } from "react-router-dom";
import { PiBookOpenTextLight } from "react-icons/pi";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { BiUserCircle, BiShow } from "react-icons/bi";
import { MdOutlineDelete } from "react-icons/md";
import { useState } from "react";
import BookModal from "./BookModal";

const BookSingleCard = ({ book }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="book-card">
      <h2 className="year-pill absolute right-4 top-4">
        {book.publishYear}
      </h2>
      <h4 className="muted-id mb-5 pr-24">{book._id}</h4>
      <div className="card-row">
        <PiBookOpenTextLight className="text-2xl text-teal-600" />
        <h2 className="text-lg font-bold leading-snug">{book.title}</h2>
      </div>
      <div className="card-row">
        <BiUserCircle className="text-2xl text-rose-500" />
        <h2 className="font-medium text-slate-600">{book.author}</h2>
      </div>
      <div className="action-row">
        <BiShow
          className="cursor-pointer text-3xl text-slate-700 hover:scale-110 hover:text-teal-700"
          onClick={() => setShowModal(true)}
        />
        <Link to={`/books/details/${book._id}`}>
          <BsInfoCircle className="text-2xl text-teal-700 hover:scale-110 hover:text-teal-900" />
        </Link>
        <Link to={`/books/edit/${book._id}`}>
          <AiOutlineEdit className="text-2xl text-amber-600 hover:scale-110 hover:text-amber-700" />
        </Link>
        <Link to={`/books/delete/${book._id}`}>
          <MdOutlineDelete className="text-2xl text-rose-600 hover:scale-110 hover:text-rose-700" />
        </Link>
      </div>
      {showModal && (
        <BookModal book={book} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default BookSingleCard;
