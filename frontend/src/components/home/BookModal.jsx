
import { AiOutlineClose } from "react-icons/ai";
import { PiBookOpenTextLight } from "react-icons/pi";
import { BiUserCircle } from "react-icons/bi";

const BookModal = ({ book, onClose }) => {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 top-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[90vh] w-[600px] max-w-full flex-col overflow-auto rounded-2xl bg-white p-6 shadow-2xl shadow-slate-950/30"
      >
        <AiOutlineClose
          className="absolute right-6 top-6 cursor-pointer text-3xl text-slate-400 hover:rotate-90 hover:text-rose-600"
          onClick={onClose}
        />
        <h2 className="year-pill w-fit">
          {book.publishYear}
        </h2>
        <h4 className="muted-id my-4 pr-12">{book._id}</h4>
        <div className="card-row">
          <PiBookOpenTextLight className="text-2xl text-teal-600" />
          <h2 className="text-2xl font-bold text-slate-900">{book.title}</h2>
        </div>
        <div className="card-row">
          <BiUserCircle className="text-2xl text-rose-500" />
          <h2 className="font-semibold text-slate-600">{book.author}</h2>
        </div>
        <p className="mt-6 text-sm font-bold uppercase tracking-wider text-slate-500">Preview Notes</p>
        <p className="my-2 leading-7 text-slate-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa,
          corporis molestias aliquid quia vel itaque non quae libero molestiae,
          veniam voluptas, id quasi error nulla debitis rem minima similique
          corrupti.
        </p>
      </div>
    </div>
  );
};

export default BookModal;
