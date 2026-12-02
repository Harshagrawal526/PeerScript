import { Link } from "react-router-dom";
import Notice from "../components/ui/Notice";

export default function NotFound() {
  return (
    <Notice
      title="We couldn't find that page"
      titleClassName="text-purple-600"
      message="The page may have moved, or the address may be incorrect."
    >
      <Link
        to="/"
        className="bg-blue-600 text-white font-semibold px-6 py-2 rounded hover:bg-blue-700 duration-100"
      >
        Go to Home
      </Link>
    </Notice>
  );
}
