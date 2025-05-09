import { lazy, useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import {
  useAddCategoryMutation,
  useDeleteCategoryMutation,
  useGetCategoryQuery,
} from "../../store/Api/Admin/CategoryApi";
import moment from "moment";
import Spinner from "../../components/ui/Spinner";
import { toast } from "react-toastify";
import ModalConfirmation from "../../components/ui/ModalConfirmation";
import { Link } from "react-router-dom";
import Trash from "../../components/common/Icons/Trash";
import Edit from "../../components/common/Icons/Edit";

export default function Category() {
  const { data: category, refetch } = useGetCategoryQuery();
  const [AddCategory, { isLoading, isError, error }] = useAddCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();
  const [categoryData, setCategoryData] = useState([]);
  const [categoryform, setCategoryform] = useState({});
  const [previewImage, setPreviewImage] = useState("");
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  useEffect(() => {
    document.title = "Dashboard | Categories - BAZAAR";
  }, []);
  const openModal = (id) => {
    setSelectedCategory(id);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedCategory(null);
  };

  const handleConfirmDelete = async () => {
    if (selectedCategory) {
      try {
        await deleteCategory(selectedCategory);
        closeModal();
        toast.success("Category deleted successfully!");
        refetch();
      } catch (error) {
        toast.error("somthing wrong!");
      }
    }
    return;
  };

  useEffect(() => {
    if (category) {
      setCategoryData(category.data);
    }
  }, [category]);

  const handleChange = (e) => {
    setCategoryform({ ...categoryform, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setCategoryform({ ...categoryform, [e.target.name]: e.target.files[0] });
    setPreviewImage(URL.createObjectURL(e.target.files[0]));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await AddCategory(categoryform).unwrap();
      refetch();
      setCategoryform({});
      setPreviewImage("");
      document.getElementById("categoryForm").reset();
      toast.success(res.message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="grid grid-cols-1 p-5">
      <ModalConfirmation
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={handleConfirmDelete}
        name={selectedCategory ? selectedCategory : ""}
      />
      <div className="shadow-md overflow-x-auto">
        <table className="min-w-full divide-y text-sm text-left text-primary">
          <thead className="text-xs text-third uppercase bg-secondary">
            <tr>
              <th scope="col" className="px-6 py-3">
                #
              </th>
              <th scope="col" className="px-6 py-3">
                Category
              </th>
              <th scope="col" className="px-6 py-3">
                Description
              </th>
              <th scope="col" className="px-6 py-3">
                Photo
              </th>
              <th scope="col" className="px-6 py-3">
                Created At
              </th>
              <th scope="col" className="px-6 py-3">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {categoryData &&
              categoryData.map((category) => (
                <tr
                  key={category.id}
                  className="bg-secondary border-b border-gray-200 hover:bg-secondary"
                >
                  <td className="px-6 py-4">{category.id}</td>
                  <td className="px-6 py-4">{category.name}</td>
                  <td className="px-6 py-4">
                    {category.description || "undefined"}
                  </td>
                  <td className="px-6 py-4">
                    <img
                      onLoad={lazy}
                      className="w-30"
                      src={category.photo}
                      alt={category.photo}
                    />
                  </td>
                  <td className="px-6 py-4">
                    {moment(category.created_at).format("YYYY-MM-DD HH:mm:ss")}
                  </td>
                  <td className="px-6 py-4 flex items-center">
                    <Link
                      to={`edit/${category.id}`}
                      className={
                        "me-1 cursor-pointer bg-green-500 text-secondary rounded-sm text-sm py-1 px-2"
                      }
                    >
                      <Edit />
                    </Link>
                    <Button
                      onClick={() => openModal(category.id)}
                      text={<Trash />}
                      className={
                        "cursor-pointer bg-red-500 text-secondary rounded-sm text-sm py-1 px-2"
                      }
                    />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <div>
        <form
          id="categoryForm"
          encType="multipart/form-data"
          onSubmit={handleSubmit}
          className="mt-6 mb-0 space-y-4 p-4  sm:p-6 lg:p-8 shadow-2xl rounded-lg bg-light"
        >
          <p className="text-center text-lg font-medium text-primary">
            {" Create New Category"}
          </p>
          <div>
            <input
              onChange={handleChange}
              type="text"
              className="w-full rounded-lg border-light p-4 pe-12 text-sm shadow-xs"
              placeholder="Name"
              name="name"
            />
            {isError && (
              <p className="text-sm text-red-500">
                {error.data.errors && error.data && error.data.errors.name}
              </p>
            )}
          </div>

          <div>
            <input
              type="file"
              className="w-full rounded-lg border-secondary p-4 pe-12 text-sm shadow-xs"
              name="photo"
              accept="image/*"
              onChange={handleFileChange}
            />
            {previewImage && (
              <img
                onLoad={lazy}
                src={previewImage}
                alt={`Preview ${previewImage}`}
                className="w-42 object-cover rounded-lg border border-primary"
              />
            )}
            {isError && (
              <p className="text-sm text-red-500">
                {error.data.errors && error.data && error.data.errors.photo}
              </p>
            )}
          </div>

          <div>
            <textarea
              onChange={handleChange}
              className="w-full rounded-lg border-secondary p-4 pe-12 text-sm shadow-xs"
              placeholder="Description"
              name="description"
            />
          </div>
          <button
            type="submit"
            className="block w-full cursor-pointer rounded-lg bg-primary px-5 py-3 text-sm font-medium text-light"
          >
            {isLoading ? <Spinner /> : "Add Category"}
          </button>
        </form>
      </div>
    </div>
  );
}
