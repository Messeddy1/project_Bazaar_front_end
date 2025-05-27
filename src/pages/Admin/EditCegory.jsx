import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useGetCategoryQuery,
  useGetOneCategoryQuery,
  useUpdateCategoryMutation,
} from "../../store/Api/Admin/CategoryApi";
import { lazy, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Spinner from "../../components/ui/Spinner";
import ImageCategory from "../../components/ui/ImageCategory";

export default function EditCegory() {
  const { id } = useParams();
  const { data: category } = useGetOneCategoryQuery(id);
  const { refetch } = useGetCategoryQuery();
  const [updateCategory, { isError, error, isLoading }] =
    useUpdateCategoryMutation();
  const [editCategory, setEditCategory] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    if (category) {
      setEditCategory(category.category);
      setPreviewImage(category.category.photo);
    }
  }, [category]);

  const handleChange = (e) => {
    setEditCategory({ ...editCategory, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("name", editCategory.name);
    formData.append("description", editCategory.description);
    if (editCategory.photo instanceof File) {
      formData.append("photo", editCategory.photo);
    }

    try {
 await updateCategory({ id, formData }).unwrap();
      toast.success("Category updated successfully");
      navigate("/dashboard/category");
      refetch();
    } catch (err) {
      toast.error("Failed to update category");
    }
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditCategory({ ...editCategory, [e.target.name]: file });
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="p-12 max-w-2xl mx-auto">
      <form
        id="categoryForm"
        encType="multipart/form-data"
        onSubmit={handleSubmit}
        className="mt-6 mb-0 space-y-4 p-4  sm:p-6 lg:p-8 bg-white rounded-lg shadow-2xl"
      >
        <p className="text-center text-lg font-medium text-primary">
          {" Edit Category"}
        </p>
        <div>
          <input
            onChange={handleChange}
            type="text"
            className="w-full rounded-lg border-secondary border p-4 pe-12 text-sm "
            placeholder="Name"
            name="name"
            value={editCategory.name}
          />
          {isError && (
            <p className="text-sm text-red-500">{error.data.errors.name}</p>
          )}
        </div>

        <div>
          <input
            type="file"
            className="w-full rounded-lg border-secondary border p-4 pe-12 text-sm "
            name="photo"
            accept="image/*"
            onChange={handleFileChange}
          />
          {previewImage && (
            <ImageCategory

              source={previewImage}
              altitude={`Preview ${previewImage}`}
              className="w-42 object-cover rounded-lg mt-5 border border-primary"
            />
          )}
          {isError && (
            <p className="text-sm text-red-500">{error.data.errors.photo}</p>
          )}
        </div>

        <div>
          <textarea
            onChange={handleChange}
            className="w-full rounded-lg  border-secondary border p-4 pe-12 text-sm "
            placeholder="Description"
            name="description"
            value={editCategory.description}
          />
        </div>
        <div className="flex items-center space-x-1">
          <button
            type="submit"
            className="block w-full cursor-pointer rounded-lg bg-primary px-5 py-3 text-sm font-medium text-secondary"
          >
            {isLoading ? <Spinner /> : "Edit Category"}
          </button>
          <Link
            to={"/dashboard/category"}
            className="block w-full text-center px-5 py-2.5 cursor-pointer rounded-lg bg-secondary text-primary border border-primary"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
