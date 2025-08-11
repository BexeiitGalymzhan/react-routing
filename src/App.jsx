import "./App.css";
import { Link, useLoaderData } from "react-router-dom";

function App() {
  const data = useLoaderData();

  return (
    <div>
      <h1>Hello from the main page of the app!</h1>
      <p>Here are some examples of links to other pages</p>
      <nav>
        <ul style={{ listStyleType: "none" }}>
          <li>
            <Link to="profile">Profile page</Link>
          </li>
          <li>
            <Link to="settings">Settings page</Link>
          </li>
        </ul>
      </nav>
      <p>
        Hello {data.region_name}, {data.country_name}
      </p>
    </div>
  );
}

export default App;
