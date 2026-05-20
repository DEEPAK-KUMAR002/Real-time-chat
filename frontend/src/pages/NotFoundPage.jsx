import { Link } from "react-router-dom";
import Button from "../components/ui/Button.jsx";

const NotFoundPage = () => (
  <div className="grid min-h-screen place-items-center bg-slate-100 p-4 dark:bg-slate-950">
    <div className="text-center">
      <p className="text-6xl font-bold text-sky-600">404</p>
      <h1 className="mt-3 text-xl font-bold text-slate-950 dark:text-white">Page not found</h1>
      <p className="mt-1 text-sm text-slate-500">That route is not part of this app.</p>
      <Link to="/chat" className="mt-5 inline-flex">
        <Button>Back to chat</Button>
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
