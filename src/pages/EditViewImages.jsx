import { useEffect, useState } from "react";
import FormContianer from "../components/ui/FormContianer";
import { useParams } from "react-router-dom";
import {
  useAddProductImagesMutation,
  useDeleteProductImagesMutation,
  useGetProductImagesByIdQuery,
} from "../store/Api/Admin/ProductImagesApi";
import Image from "../components/ui/Image";
import { toast } from "react-toastify";

export default function EditViewImages() {
  const { id } = useParams();
  const { data: productImages ,refetch} = useGetProductImagesByIdQuery(id);
  const [addProductImages] = useAddProductImagesMutation();
  const [deleteProductImages] = useDeleteProductImagesMutation();
  const [previewImage, setPreviewImage] = useState([]);
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (productImages) {
      setPreviewImage(productImages.images);
    }
  }, [productImages]);
  console.log(previewImage);
  
  const handaleSubmit = async (e) => {
    e.preventDefault();
    try {
     await addProductImages({ data:images, id }).unwrap();
     refetch()
     document.getElementById("imageForm").reset();
    } catch (error) {
      console.log(error);
    }
  };
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    setImages(files);
  };

  const handleDeleteImage =async (id) => {
    try {
    await deleteProductImages(id);
        refetch()

    } catch (error) {
      toast.error("somthing wrong!");
      console.log(error);
    }
  };
  return (
    <div className="min-h-screen p-5 ">
      <FormContianer>
        <form id="imageForm" onSubmit={handaleSubmit} className="bg-white shadow-2xl p-6 rounded-lg">
          <h2 className="text-2xl font-bold text-primary text-center mb-6">
            Add Product Images
          </h2>
          <div>
            <label
              className="text-sm font-normal text-gray-500"
              htmlFor="photo"
            >
              Photo of Product
            </label>
            <input
              type="file"
              id="photo"
              className="w-full rounded-lg border mb-3 border-secondary p-4 pe-12 text-sm shadow-xs"
              name="photo"
              accept="image/*"
              multiple
              onChange={handleFileChange}
            />
            <button
              className="py-2 px-4 bg-primary text-secondary text-sm block rounded-lg cursor-pointer w-full"
              type="submit"
            >
              Add Photo
            </button>
            {(previewImage && previewImage.length > 0) && (
              <div className="grid grid-cols-2 gap-2 md:grid-cols-5 mt-2">
                {previewImage.map((image, index) => (
                  <div key={index} className="relative w-50 shadow-lg">
                    <Image
                      source={image.images}
                      altitude={`Preview ${index}`}
                      className="w-full cover rounded-lg border border-primary"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteImage(image.id)}
                      className="absolute cursor-pointer top-0 right-0 bg-red-600 text-white text-xs px-2 py-1 rounded-full"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </form>
      </FormContianer>
    </div>
  );
}
