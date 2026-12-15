import { Link } from "react-router";
import { IoMdArrowBack } from "react-icons/io";

export default function BackButton() {
  return (
    <Link to="/" className="inline-flex items-center gap-1 pl-4">
      <IoMdArrowBack size={15} /> <span>Back to trips</span>
    </Link>
  );
}
