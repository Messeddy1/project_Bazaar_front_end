import {
  useAddProductMutation,
  useDeleteProductMutation,
  useGetAllProductsQuery,
} from "../../store/Api/Admin/ProductsApi";
import { useEffect, useState } from "react";
import ModalConfirmation from "../../components/ui/ModalConfirmation";
import SearchInputs from "../../components/ui/SearchInputs";
import { useGetCategoryQuery } from "../../store/Api/Admin/CategoryApi";
import { toast } from "react-toastify";
import SortDropdown from "../../components/ui/SortDropDown";
import TableProduct from "../../components/layout/TableProduct";
import { FormCreateProducts } from "../../components/layout/FormCreateProducts";

export default function Product() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [sort, setSort] = useState("");
  const [orderBy, setOrderBy] = useState("asc");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState([]);
  const [products, setProducts] = useState([]);
  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: 1,
    discount: 0,
    category_id: "",
    description: "",
    colors,
  });
  const [category_id, setCategory_id] = useState("");

  ////////////////////////////////////////////////////////////////

  const [deleteProduct] = useDeleteProductMutation();
  const [addProduct, { isLoading, isError, error }] = useAddProductMutation();
  const { data: allProducts, refetch } = useGetAllProductsQuery({
    page: currentPage,
    search,
    sort,
    orderBy,
    category_id,
    per_page: 5,
  });
  const { data: allcategory } = useGetCategoryQuery();

  useEffect(() => {
    document.title = "Dashboard | Products - BAZAAR";
    if (allcategory) {
      setCategory(allcategory.data);
    }
    if (allProducts) {
      setProducts(allProducts.products.data);
      setLastPage(allProducts.products.last_page);
      setCurrentPage(allProducts.products.current_page);
    }
  }, [allProducts, allcategory]);

  const handalchangSearch = (search) => {
    setSearch(search);
  };

  const handleSortChange = (field, order, category) => {
    setSort(field);
    setOrderBy(order);
    setCategory_id(category);
  };

  const openModal = (id) => {
    setModalOpen(true);
    setSelectedProductId(id);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedProductId(null);
  };

  const handleConfirmDelete = async () => {
    if (selectedProductId) {
      try {
        await deleteProduct(selectedProductId);
        toast.success("Product deleted successfully");
        closeModal();
        refetch();
      } catch (error) {
        console.log(error);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formProduct = new FormData();
    formProduct.append("name", formData.name);
    formProduct.append("price", formData.price);
    formProduct.append("quantity", formData.quantity);
    formProduct.append("discount", formData.discount);
    formProduct.append("category_id", formData.category_id);
    formProduct.append("description", formData.description);
    if (colors.length > 0) {
      colors.forEach((color) => {
        formProduct.append("colors[]", color);
      });
    }
    if (sizes.length > 0) {
      sizes.forEach((size) => {
        formProduct.append("sizes[]", size.value);
      });
    }
    try {
    await addProduct(formProduct).unwrap();
      toast.success("Product added successfully");
      document.getElementById("productForm").reset();
      refetch();
      setFormData({});
      setColors([]);
    } catch (error) {
      console.log(error);
    }
  };
  const colorchnage = (color) => {
    setColors(color);
  };
  const onSizeChange = (size) => {
    setSizes(size);
  };

  return (
    <div className="min-h-screen p-5">
      <SearchInputs onChangeInput={handalchangSearch} />
      <SortDropdown onSortChange={handleSortChange} />
      <ModalConfirmation
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={handleConfirmDelete}
        name={selectedProductId || ""}
      />
      <TableProduct
        products={products}
        openModal={openModal}
        currentPage={currentPage}
        lastPage={lastPage}
        setCurrentPage={setCurrentPage}
      />
      <FormCreateProducts
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        isError={isError}
        error={error}
        isLoading={isLoading}
        category={category}
        FormProduct={formData}
        title={"Create New Product"}
        colorchnage={colorchnage}
        onSizeChange={onSizeChange}
      />
    </div>
  );
}
