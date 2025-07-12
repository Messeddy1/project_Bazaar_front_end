import PropTypes from "prop-types";

SortDropdown.propTypes = {
  onSortChange: PropTypes.func.isRequired,
  initialCategory: PropTypes.string,
};

import { useEffect, useState } from "react";
import { useGetCategoryQuery } from "../../store/Api/Admin/CategoryApi";

function SortDropdown({ onSortChange, initialCategory = "" }) {
  const [categories, setCategories] = useState([]);
  const [sortFields, setSortFields] = useState([]);
  const [isOpen,setIsOpen]=useState(false)
  const [sortCategory, setSortCategory] = useState(initialCategory);
  const [sortOrder, setSortOrder] = useState("asc");

  const { data } = useGetCategoryQuery();

  // Effect to set categories from API
  useEffect(() => {
    if (data) {
      setCategories(data.data);
    }
  }, [data]);

  // Effect to sync with initialCategory changes
  useEffect(() => {
    setSortCategory(initialCategory);
  }, [initialCategory]);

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
  const handleOpen =()=>{
    setIsOpen(!isOpen)
  }
  return (
    <div className="relative z-20">
      <form className="max-w-xs w-full mx-auto">
        <div className="group relative">
          <div onClick={handleOpen} className="flex items-center justify-between space-x-2 rounded-lg bg-white shadow-md hover:shadow-lg transition-shadow duration-300 px-4 py-3 cursor-pointer border border-gray-100">
            <span className="font-medium text-gray-700 flex items-center gap-2">
              <i className="fa-solid fa-filter text-primary/80"></i>
              <span>Filters</span>
            </span>
            <i className="fa-solid fa-chevron-down text-primary/80 group-hover:rotate-180 transition-transform duration-300"></i>
          </div>

          <div className={`${isOpen ?"visible opacity-100" :" invisible opacity-0"} group-hover:visible group-hover:opacity-100 absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl py-4 transition-all duration-300 border border-gray-100`}>
            {/* Sort Fields Section */}
            <div className="px-4 mb-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Sort by
              </h3>
              <div className="space-y-2">
                {["price", "created_at", "name"].map((field) => (
                  <div key={field} className="flex items-center space-x-3">
                    <label className="relative flex items-center cursor-pointer group/check w-full rounded-md hover:bg-gray-50 py-1 px-2 transition-colors">
                      <input
                        className="peer hidden"
                        type="checkbox"
                        checked={sortFields.includes(field)}
                        onChange={() => handleSortChange(field)}
                      />
                      <span className="w-5 h-5 flex justify-center items-center rounded border-2 border-primary/30 group-hover/check:border-primary transition-colors peer-checked:bg-primary peer-checked:border-primary">
                        <i className="fa-solid fa-check text-white text-xs opacity-0 peer-checked:opacity-100 transition-opacity"></i>
                      </span>
                      <span className="ml-3 text-gray-600 text-sm capitalize group-hover/check:text-primary transition-colors">
                        {field === "created_at" ? "Date" : field}
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Direction */}
            <div className="px-4 py-3 border-t border-b border-gray-100">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Order</span>
                <button
                  type="button"
                  onClick={toggleSortOrder}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-gray-50 hover:bg-gray-100 transition-colors text-sm font-medium text-gray-700"
                >
                  <i
                    className={`fa-solid ${
                      sortOrder === "asc" ? "fa-arrow-up" : "fa-arrow-down"
                    } text-primary/80`}
                  ></i>
                  <span className="capitalize">
                    {sortOrder === "asc" ? "Ascending" : "Descending"}
                  </span>
                </button>
              </div>
            </div>

            {/* Categories Section */}
            {categories && categories.length > 0 && (
              <div className="px-4 pt-3">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  Categories
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                  {categories.map((cat) => (
                    <div key={cat.id}>
                      <label className="relative flex items-center cursor-pointer group/cat w-full rounded-md hover:bg-gray-50 py-1 px-2 transition-colors">
                        <input
                          className="peer hidden"
                          type="checkbox"
                          checked={sortCategory === cat.id}
                          onChange={() => handleSortCategory(cat.id)}
                        />
                        <span className="w-5 h-5 flex justify-center items-center rounded border-2 border-primary/30 group-hover/cat:border-primary transition-colors peer-checked:bg-primary peer-checked:border-primary">
                          <i className="fa-solid fa-check text-white text-xs opacity-0 peer-checked:opacity-100 transition-opacity"></i>
                        </span>
                        <span className="ml-3 text-gray-600 text-sm group-hover/cat:text-primary transition-colors">
                          {cat.name}
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default SortDropdown;
