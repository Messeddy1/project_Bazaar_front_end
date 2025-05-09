import PropTypes from "prop-types";
SortDropdown.propTypes = {
  onSortChange: PropTypes.func.isRequired,
};
import { Fragment, useEffect, useState } from "react";
import { useGetCategoryQuery } from "../../store/Api/Admin/CategoryApi";

function SortDropdown({ onSortChange }) {
  const [categories, setCategories] = useState([]);
  const [sortFields, setSortFields] = useState([]);
  const [sortCategory, setSortCategory] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const { data } = useGetCategoryQuery();

  useEffect(() => {
    if (data) {
      setCategories(data.data);
    }
  }, [data]);

  const handleSortChange = (field) => {
    let updatedFields;
    if (sortFields.includes(field)) {
      updatedFields = sortFields.filter((f) => f !== field);
    } else {
      updatedFields = [...sortFields, field];
    }
    setSortFields(updatedFields);
    onSortChange(updatedFields, sortOrder, sortCategory);
  };

  const handleSortCategory = (category_id) => {
    const newCategory = category_id === sortCategory ? "" : category_id;
    setSortCategory(newCategory);
    onSortChange(sortFields, sortOrder, newCategory);
  };

  const toggleSortOrder = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newOrder);
    onSortChange(sortFields, newOrder, sortCategory);
  };

  return (
    <div className="">
      <form className="max-w-50 ms-auto">
        <div className="group relative cursor-pointer py-2">
          <div className="flex items-center justify-between space-x-5 rounded-lg bg-light mt-0 px-4">
            <span className="menu-hover py-2 px-2 font-medium text-dark">
            Sort by:
            </span>
          </div>

          <div className="invisible absolute z-50 flex w-full flex-col bg-light py-2 px-4 text-dark shadow-2xl rounded-md group-hover:visible">
            {["price", "created_at", "name"].map((field) => (
              <div key={field} className="flex items-center space-x-3 my-1">
                <label className="group w-full flex items-center cursor-pointer">
                  <input
                    className="peer hidden"
                    type="checkbox"
                    checked={sortFields.includes(field)}
                    onChange={() => handleSortChange(field)}
                  />
                  <span className="relative w-5 h-5 flex justify-center items-center bg-light border-2 border-primary rounded-md peer-checked:bg-primary">
                    <span className="absolute inset-0 peer-checked:opacity-100 rounded-md"></span>
                    <i className="hidden fa-solid fa-check text-white text-lg peer-checked:block scale-50 peer-checked:scale-100"></i>
                  </span>
                  <span className="ml-3 text-dark text-xs capitalize">
                    {field === "created_at" ? "date" : field }
                  </span>
                </label>
              </div>
            ))}

            <div className="mt-2 flex justify-between items-center mb-2">
              <span className="text-dark">order:</span>
              <button
                type="button"
                onClick={toggleSortOrder}
                className="flex items-center space-x-2 bg-primary text-white px-3 py-1 rounded-md"
              >
                <i
                  className={`fa-solid ${
                    sortOrder === "asc" ? "fa-arrow-up" : "fa-arrow-down"
                  }`}
                ></i>
                <span className="capitalize">
                  {sortOrder === "asc" ? "up" : "down"}
                </span>
              </button>
            </div>

            {categories && (
              <Fragment>
                {categories.map((cat) => (
                  <div key={cat.id} className="flex items-center space-x-3">
                    <label className="group w-full flex items-center cursor-pointer">
                      <input
                        className="hidden peer"
                        type="checkbox"
                        checked={sortCategory === cat.id}
                        onChange={() => handleSortCategory(cat.id)}
                      />
                      <span className="relative w-5 h-5 flex justify-center items-center bg-light border-2 border-primary rounded-md peer-checked:bg-primary">
                        <span className="absolute inset-0 peer-checked:opacity-100 rounded-md"></span>
                        <i className="hidden fa-solid fa-check text-white text-lg peer-checked:block scale-50 peer-checked:scale-100"></i>
                      </span>
                      <span className="ml-3 text-xs text-dark capitalize">
                        {cat.name}
                      </span>
                    </label>
                  </div>
                ))}
              </Fragment>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default SortDropdown;
