import { useState } from "react";
import Header from "../Header/Header.jsx";
import "./UserHomePage.css";

function UserHomePage() {
  const [categoriesState, setCategoriesState] = useState([]);

  const [catErr, setCatErr] = useState("");

  function addCategory(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const category = formData.get("newCategory").trim();

    if (!category) {
      setCatErr("Enter a Category Name");
      return;
    }

    if (categoriesState.includes(category)) {
      setCatErr(`${category} Already Exists`);
      return;
    }

    setCategoriesState([...categoriesState, category]);
    setCatErr("");
    e.target.reset();
  }

  return (
    <>
      <Header />
      <main className="home-page">
        <section
          className={
            categoriesState.length === 0
              ? "category-panel category-panel--empty"
              : "category-panel"
          }
        >
          <p className="welcome">Hey $USERNAME</p>
          {categoriesState.length > 0 && (
            <>
              <h2>Select a Category</h2>
              <ul className="category-list" aria-label="Your categories">
                {categoriesState.map((category, index) => (
                  <li key={index}>
                    <button type="button" className="category-item">
                      <span>{category}</span>
                      <span className="category-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="create-category">
            <h2>New Category Name</h2>
            {catErr && (
              <div id="cat-err" className="cat-error" role="alert">
                <svg
                  className="cat-error-icon"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-.75 4h1.5v5h-1.5V6Zm0 6.5h1.5v1.5h-1.5v-1.5Z" />
                </svg>
                <span>{catErr}</span>
              </div>
            )}
            <form onSubmit={addCategory}>
              <label className="visually-hidden" htmlFor="newCategory">
                New category name
              </label>
              <div className="category-form">
                <input
                  id="newCategory"
                  type="text"
                  name="newCategory"
                  placeholder="Enter a Category Name"
                  autoComplete="off"
                />
                <button type="submit">Create Category</button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}

export default UserHomePage;
