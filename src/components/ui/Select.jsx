/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import Select from "react-select";

const sizes = [
  { value: "S", label: "Small" },
  { value: "M", label: "Medium" },
  { value: "L", label: "Large" },
  { value: "XL", label: "Extra Large" },
  { value: "XXL", label: "2 Extra Large" },
  { value: "XXXL", label: "3 Extra Large" },
  { value: "XXXXL", label: "4 Extra Large" },
  { value: "XXXXXL", label: "5 Extra Large" },
];

const SelectTags = ({ size, defaultSizes }) => {
  const [selectedSizes, setSelectedSizes] = useState([]);
  
  
  const handleChange = (selectedOptions) => {
    setSelectedSizes(selectedOptions);
  };

  const handleClick = (e) => {
    e.preventDefault();
    size(selectedSizes);
  };

  useEffect(() => {
    if (defaultSizes && Array.isArray(defaultSizes)) {
      const selectedOptions = defaultSizes.map((defaultSize) => {
        return sizes.find((size) => size.value === defaultSize.name) || null;
      }).filter(Boolean); 
      setSelectedSizes(selectedOptions);
    }
  }, [defaultSizes]); 

  return (
    <div>
      <label htmlFor="sizes">Select Sizes</label>
      <Select
        value={selectedSizes} 
        onChange={handleChange}
        isMulti
        name="sizes"
        options={sizes}
        className="basic-multi-select"
        classNamePrefix="select"
      />
      <button
        type="button"
        className="bg-primary text-light text-sm py-2 px-4 rounded-md mt-2"
        onClick={handleClick}
      >
        Add Sizes
      </button>
    </div>
  );
};

export default SelectTags;
