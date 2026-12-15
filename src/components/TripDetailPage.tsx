import { Link, useParams } from "react-router";

export default function TripDetailPage() {
  const { id } = useParams();
  return (
    <>
      <h1>Trip - {id}</h1>
      <Link to="/">
        <a>Back to trips</a>
      </Link>
      ;
    </>
  );
}
