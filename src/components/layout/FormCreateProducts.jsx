/* eslint-disable react/prop-types */
import { useState } from "react";
import Spinner from "../ui/Spinner";
import SelectTags from "../ui/Select";

export const FormCreateProducts = ({
  handleSubmit,
  handleChange,
  isError,
  error,
  isLoading,
  category,
  FormProduct,
  title,
  colorchnage,
  onSizeChange,
}) => {
  const [colors, setColors] = useState(["#000000"]);
  const addColorInput = () => {
    setColors([...colors, "#000000"]);
  };
  const handleColorChange = (index, event) => {
    const newColors = [...colors];
    newColors[index] = event.target.value;
    setColors(newColors);
  };
  const deleteColor = (index) => {
    const newColors = colors.filter((_, i) => i !== index);
    setColors(newColors);
  };
  const submitColor = (e) => {
    e.preventDefault();
    colorchnage(colors);

  };
  const handalesize =(size)=>{
    onSizeChange(size);
  }
  return (
    <form
      id="productForm"
      encType="multipart/form-data"
      onSubmit={handleSubmit}
      className="mt-6 mb-0 space-y-4 p-4 shadow-lg sm:p-6 lg:p-8 bg-light rounded-lg"
    >
      <h3 className="text-center text-xl font-bold text-primary">{title}</h3>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-1">
        <div>
          <label className="text-sm font-normal text-dark" htmlFor="name">
            Name of Product
          </label>
          <input
            id="name"
            onChange={handleChange}
            type="text"
            className="w-full rounded-lg border-light p-4 text-sm"
            placeholder="Name"
            name="name"
            value={FormProduct.name || ""}
          />
          {isError && (
            <p className="text-sm text-red-500">{error?.data?.errors?.name}</p>
          )}
        </div>

        {/* Price Input */}
        <div>
          <label className="text-sm font-normal text-dark" htmlFor="price">
            Price of Product
          </label>
          <input
            id="price"
            name="price"
            onChange={handleChange}
            type="number"
            className="w-full rounded-lg border-light p-4 text-sm"
            placeholder="300 MAD"
            value={FormProduct.price || ""}
          />
          {isError && (
            <p className="text-sm text-red-500">{error?.data?.errors?.price}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-normal text-dark" htmlFor="quantity">
            Quantity of Product
          </label>
          <input
            id="quantity"
            name="quantity"
            onChange={handleChange}
            type="number"
            className="w-full rounded-lg border-light p-4 text-sm"
            placeholder="1"
            min={1}
            value={FormProduct.quantity || 1}
          />
          {isError && (
            <p className="text-sm text-red-500">
              {error?.data?.errors?.quantity}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1">
        <div>
          <label className="text-sm font-normal text-dark" htmlFor="discount">
            Do you want to add a discount?
          </label>
          <input
            onChange={handleChange}
            id="discount"
            type="range"
            className="w-full rounded-lg border-light p-4 text-sm"
            max={90}
            min={0}
            step={5}
            value={FormProduct.discount}
            name="discount"
          />
          <span className="text-lg font-semibold text-dark">
            {FormProduct.discount}%
          </span>
        </div>

        <div>
          <label className="text-sm font-normal text-dark" htmlFor="category">
            Select Category
          </label>
          <select
            className="w-full rounded-lg border-light p-4 text-sm"
            name="category_id"
            id="category"
            onChange={handleChange}
            defaultValue="Choose a Category"
            value={FormProduct.category_id || ""}
          >
            <option value="Choose a Category" disabled>
              Choose a Category
            </option>
            {category &&
              category.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
          </select>
          {isError && (
            <p className="text-sm text-red-500">
              {error?.data?.errors?.category_id}
            </p>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
        <div>
          {" "}
          <label className="text-sm font-normal text-dark" htmlFor="product">
            Description of Product
          </label>
          <textarea
            onChange={handleChange}
            className="w-full rounded-lg border-light p-4 text-sm"
            placeholder="Description"
            name="description"
            id="product"
            value={FormProduct.description || ""}
          />
          {isError && (
            <p className="text-sm text-red-500">
              {error?.data?.errors?.description}
            </p>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            {(FormProduct.colors?.length > 0 ? FormProduct.colors : colors).map(
              (color, index) => (
                <div key={index} className="mb-2 relative ">
                  <label className="mr-2">Color {index + 1}:</label>
                  <input
                    type="color"
                    value={color.hex_code || color}
                    onChange={(e) => handleColorChange(index, e)}
                    className="w-10 h-10"
                  />
                  <button
                    type="button"
                    onClick={() => deleteColor(index)}
                    className="absolute top-0 -right-1 bg-red-600 text-light text-xs rounded-full px-1 py-0"
                  >
                    X
                  </button>
                </div>
              )
            )}
          </div>

          <button
            type="button"
            onClick={addColorInput}
            className="mt-2 p-2 bg-primary rounded-md text-light"
          >
            Add another color
          </button>
          <button
            className="bg-primary ms-2 text-sm py-2 px-4 rounded-md text-light"
            onClick={(e) => submitColor(e)}
          >
            Submit
          </button>
        </div>
        <div>
        <SelectTags size={handalesize} defaultSizes={FormProduct.sizes}/>
        </div>
      </div>

      <button
        type="submit"
        className="block w-full cursor-pointer rounded-lg bg-primary px-5 py-3 text-sm font-medium text-light"
      >
        {isLoading ? <Spinner /> : "Add Product"}
      </button>
    </form>
  );
};
