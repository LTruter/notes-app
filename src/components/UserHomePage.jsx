import { useState } from "react";
import Header from "./Header/Header.jsx";

function UserHomePage() {
  const [categoriesState, setCategoriesState] = useState([]);

  function addCategory(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const category = formData.get("newCategory");

    setCategoriesState([...categoriesState, category]);
  }

  return (
    <>
      <Header />
      <div>Hey $USERNAME</div>
      <div>Select a Category</div>
      <ul>
        {categoriesState
          ? categoriesState.map((category) => <li>{category}</li>)
          : ""}
      </ul>
      <div>Create a category</div>
      <form onSubmit={addCategory}>
        <input type="text" name="newCategory"></input>
        <button type="submit">Save</button>
      </form>
    </>
  );
}

export default UserHomePage;
