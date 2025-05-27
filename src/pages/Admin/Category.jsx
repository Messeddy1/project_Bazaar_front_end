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
import FormContianer from "../../components/ui/FormContianer";
import ImageCategory from "../../components/ui/ImageCategory";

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
      <div
        className="min-h-screen p-8"

      >
        <ModalConfirmation
          isOpen={isModalOpen}
          onClose={closeModal}
          onConfirm={handleConfirmDelete}
          name={selectedCategory ? selectedCategory : ""}
        />
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-[#364153] mb-2 text-center">Categories</h1>
            <p className="text-center text-[#364153]/70 mb-6">Manage your product categories below</p>
          </div>
          <div className="shadow-2xl rounded-xl overflow-x-auto bg-white">
            <table className="min-w-full divide-y text-sm text-left text-[#364153]">
              <thead className="text-xs uppercase bg-secondary text-white" >
                <tr>
                  <th scope="col" className="px-6 py-4">#</th>
                  <th scope="col" className="px-6 py-4">Category</th>
                  <th scope="col" className="px-6 py-4">Description</th>
                  <th scope="col" className="px-6 py-4">Photo</th>
                  <th scope="col" className="px-6 py-4">Created At</th>
                  <th scope="col" className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categoryData &&
                  categoryData.map((category, idx) => (
                    <tr
                      key={category.id}
                      className={`transition-colors duration-200 ${
                        idx % 2 === 0 ? "bg-white" : "bg-[#d4a373]/20"
                      } border-b border-gray-200 hover:bg-[#d4a373]/30`}
                    >
                      <td className="px-6 py-4 font-semibold">{category.id}</td>
                      <td className="px-6 py-4 font-medium">{category.name}</td>
                      <td className="px-6 py-4 text-gray-600">
                        {category.description || <span className="italic text-gray-400">undefined</span>}
                      </td>
                      <td className="px-6 py-4">
                        <ImageCategory
                          className="w-16 h-16 object-cover rounded-lg border border-gray-200 shadow"
                          source={category.photo}
                          altitude={category.name}
                        />
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        {moment(category.created_at).format("YYYY-MM-DD HH:mm:ss")}
                      </td>
                      <td className="px-6 py-4 flex items-center gap-2">
                        <Link
                          to={`edit/${category.id}`}
                          className="me-1 cursor-pointer bg-green-500 hover:bg-green-600 transition text-secondary rounded-md text-sm py-1 px-3 shadow"
                          title="Edit"
                        >
                          <Edit />
                        </Link>
                        <Button
                          onClick={() => openModal(category.id)}
                          text={<Trash />}
                          className="cursor-pointer bg-red-500 hover:bg-red-600 transition text-secondary rounded-md text-sm py-1 px-3 shadow"
                          title="Delete"
                        />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 max-w-lg mx-auto">
            <form
              id="categoryForm"
              encType="multipart/form-data"
              onSubmit={handleSubmit}
              className="space-y-6 p-8 shadow-2xl rounded-2xl bg-white border border-[#d4a373]/40"
            >
              <p className="text-center text-2xl font-semibold text-[#364153] mb-2">
                Create New Category
              </p>
              <div>
                <label className="block text-sm font-medium text-[#364153] mb-1">Name</label>
                <input
                  onChange={handleChange}
                  type="text"
                  className="w-full rounded-lg border border-[#d4a373] p-4 pe-12 text-sm shadow focus:ring-2 focus:ring-[#d4a373] focus:border-[#d4a373] transition"
                  placeholder="Name"
                  name="name"
                />
                {isError && (
                  <p className="text-sm text-red-500 mt-1">
                    {error.data.errors && error.data && error.data.errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#364153] mb-1">Photo</label>
                <input
                  type="file"
                  className="w-full rounded-lg border border-[#d4a373] p-4 pe-12 text-sm shadow focus:ring-2 focus:ring-[#d4a373] focus:border-[#d4a373] transition"
                  name="photo"
                  accept="image/*"
                  onChange={handleFileChange}
                />
                {previewImage && (
                  <ImageCategory
                    source={previewImage}
                    altitude={`Preview ${previewImage}`}
                    className="w-32 h-32 object-cover rounded-lg border border-[#d4a373] mt-3 shadow"
                  />
                )}
                {isError && (
                  <p className="text-sm text-red-500 mt-1">
                    {error.data.errors && error.data && error.data.errors.photo}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#364153] mb-1">Description</label>
                <textarea
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#d4a373] p-4 pe-12 text-sm shadow focus:ring-2 focus:ring-[#d4a373] focus:border-[#d4a373] transition"
                  placeholder="Description"
                  name="description"
                  rows={3}
                />
              </div>
              <button
                type="submit"
                className="block w-full cursor-pointer rounded-lg bg-secondary px-5 py-3 text-sm font-medium text-white shadow-lg hover:bg-primary transition"
              >
                {isLoading ? <Spinner /> : "Add Category"}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
}
