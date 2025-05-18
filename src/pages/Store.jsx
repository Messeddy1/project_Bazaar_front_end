import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CardPorduct from "../components/ui/CardProduct";
import { useGetAllProductsQuery } from "../store/Api/Admin/ProductsApi";
import SortDropdown from "../components/ui/SortDropDown";
import SearchInputs from "../components/ui/SearchInputs";

export default function Store() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = parseInt(searchParams.get("category")) || "";


  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category_id, setCategory_id] = useState(initialCategory);
  const [orderBy, setOrderBy] = useState("asc");
  const [products, setProducts] = useState([]);
  const { data: allProducts } = useGetAllProductsQuery({
    page: currentPage,
    search,
    sort,
    orderBy,
    category_id,
    per_page: 12,
  });
  const handalchangSearch = (search) => {
    setSearch(search);
  };

  // Handle URL parameters when category changes
  useEffect(() => {
    if (category_id) {
      setSearchParams((params) => {
        params.set("category", category_id);
        return params;
      });
    } else {
      setSearchParams((params) => {
        params.delete("category");
        return params;
      });
    }
  }, [category_id, setSearchParams]);

  useEffect(() => {
    document.title = "Store - BAZAAR";
    if (allProducts) {
      setProducts(allProducts.products.data);
      setLastPage(allProducts.products.last_page);
      setCurrentPage(allProducts.products.current_page);
    }
  }, [allProducts]);

  const handleSortChange = (field, order, category) => {
    setSort(field);
    setOrderBy(order);
    setCategory_id(category);
  };
  return (
    <div className=" p-2 md:px-12">
      {" "}
      <SearchInputs onChangeInput={handalchangSearch} />
      <SortDropdown
        onSortChange={handleSortChange}
        initialCategory={category_id}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 p-5  lg:gap-8">
        {products &&
          products.length > 0 &&
          products.map((product) => (
            <CardPorduct key={product.id} product={product} />
          ))}
      </div>
      <div className="flex justify-center mt-4 space-x-2">
        <button
          className={`px-4 py-2 border rounded ${
            currentPage === 1
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-500 text-white"
          }`}
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span className="px-4 py-2 border bg-gray-100">
          {currentPage} / {lastPage}
        </span>

        <button
          className={`px-4 py-2 border rounded ${
            currentPage === lastPage
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-500 text-white"
          }`}
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === lastPage}
        >
          Next
        </button>
      </div>
    </div>
  );
}
