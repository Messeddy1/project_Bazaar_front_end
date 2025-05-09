import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_BACK_END_API}/api`,
    credentials: "include",
    prepareHeaders: (headers, { getState }) => {
      headers.set("Accept", "application/json");
      const token = getState().auth.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["products"],
  endpoints: (builder) => ({
    getAllProducts: builder.query({
      query: ({ page, sort, search, per_page,orderBy,category_id }) => ({
        url: `/products?per_page=${per_page}&category_id=${category_id}&order=${orderBy}&page=${page}&search=${search}&sort=${sort}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "products", id }],
    }),
    getProductById: builder.query({
      query: (id) => ({
        url: `/products/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "products", id }],
    }),
    addProduct: builder.mutation({
      query: (data) => {
        return {
          url: "/products",
          method: "POST",
          body: data,
        };
      },
      invalidatesTags: () => ["products"],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [{ type: "products", id }],
    }),
    updateProduct: builder.mutation({
      query: ({ id, form }) => ({
        url: `/products/edit/${id}`,
        method: "POST",
        body: form,
      }),
      invalidatesTags: (result, error, id) => [{ type: "products", id }],
    }),
    getFeauterdProducts: builder.query({
      query: () => ({
        url: "/products/product/featured",
        method: "GET",
      }),
    }),
    providesTags: (result, error, id) => [{ type: "products", id }],
  }),
});

export const {
  useGetFeauterdProductsQuery,
  useGetAllProductsQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useAddProductMutation,
  useGetProductByIdQuery,
} = productApi;
