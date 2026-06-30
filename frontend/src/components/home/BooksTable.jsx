import { Link } from "react-router-dom";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";

const BooksTable = ({ books }) => {
  return (
    <div className="table-wrap">
      <table className="book-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Title</th>
            <th className="max-md:hidden">Author</th>
            <th className="max-md:hidden">Publish Year</th>
            <th className="text-center">Operations</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={book._id}>
              <td className="font-semibold text-slate-500">{index + 1}</td>
              <td className="font-semibold">{book.title}</td>
              <td className="max-md:hidden">{book.author}</td>
              <td className="max-md:hidden">{book.publishYear}</td>
              <td>
                <div className="flex justify-center gap-x-4">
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
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BooksTable;
