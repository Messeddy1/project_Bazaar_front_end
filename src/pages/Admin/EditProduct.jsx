import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useGetCategoryQuery } from "../../store/Api/Admin/CategoryApi";
import {
  useGetProductByIdQuery,
  useUpdateProductMutation,
} from "../../store/Api/Admin/ProductsApi";
import { toast } from "react-toastify";
import { FormCreateProducts } from "../../components/layout/FormCreateProducts";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: allCategory } = useGetCategoryQuery();
  const { data: productData, refetch } = useGetProductByIdQuery(id);
  const [updateProduct, { isLoading, isError, error }] =
    useUpdateProductMutation();

  const [category, setCategory] = useState([]);
  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    discount: "",
    category_id: "",
    quantity: "",
    description: "",
    colors: [],
    sizes: [],
  });

  useEffect(() => {
    if (allCategory?.data) {
      setCategory(allCategory.data);
    }
    if (productData?.product) {
      setFormData({
        name: productData.product.name || "",
        price: productData.product.price || "",
        discount: productData.product.discount || "",
        category_id: productData.product.category_id || "",
        quantity: productData.product.quantity || "",
        description: productData.product.description || "",
        colors: productData.product.colors
          ? [...productData.product.colors]
          : [],
        sizes: productData.product.sizes ? [...productData.product.sizes] : [],
      });
      setColors(
        productData.product.colors ? [...productData.product.colors] : []
      );
      setSizes(productData.product.sizes ? [...productData.product.sizes] : []);
    }
  }, [allCategory, productData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("_method", "PUT");
    Object.entries(formData).forEach(([key, value]) => {
      if (key !== "colors") {
        form.append(key, value);
      }
    });
    colors.forEach((color) => {
      form.append("colors[]", color);
    });
    if (sizes.length > 0) {
      sizes.forEach((size) => {
        form.append("sizes[]", size.value);
      });
    }
    try {
      await updateProduct({ id, form }).unwrap();
      refetch();
      toast.success("Product updated successfully");
      navigate("/dashboard/product");
    } catch (error) {
      console.log(error);
    }
  };
  const colorChange = (newColors) => {
    setColors(newColors);
    setFormData((prev) => ({
      ...prev,
      colors: newColors,
    }));
  };
  const onSizeChange = (size) => {
    setSizes(size);
  };
  return (
    <div className="p-5 mt-5">
      <FormCreateProducts
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        isError={isError}
        error={error}
        isLoading={isLoading}
        category={category}
        FormProduct={formData}
        colorchnage={colorChange}
        title="Update Product"
        onSizeChange={onSizeChange}
      />
    </div>
  );
}
