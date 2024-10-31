import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <nav>
        <ul>
          <li
            className="p-2 rounded-md border-2 flex flex-row gap-2 border-red-100"
            key="home-button"
          >
            <Link
              className="bg-gray-400 px-4 py-1 rounded-md"
              style={{ color: "white" }}
              to="/"
            >
              Home
            </Link>
            <Link
              className="bg-gray-400 px-4 py-1 rounded-md"
              style={{ color: "white" }}
              to="/create"
            >
              Create a Crewmate
            </Link>
            <Link
              className="bg-gray-400 px-4 py-1 rounded-md"
              style={{ color: "white" }}
              to="/gallery"
            >
              Crewmate Gallery
            </Link>
          </li>
        </ul>
      </nav>
      <Outlet />
    </div>
  );
};

export default Layout;
