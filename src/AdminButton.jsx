import { Link } from "react-router-dom";
import "./AdminButton.css";

export default function AdminButton() {
  return (
    <div className="AdminButton">
      <Link to="admin">
        <p className="button">Page Admin</p>
      </Link>
    </div>
  );
}
