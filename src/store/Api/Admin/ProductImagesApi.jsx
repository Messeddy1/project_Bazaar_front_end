import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const productImagesApi = createApi({
  reducerPath: "productImagesApi",
  baseQuery: fetchBaseQuery({
    baseUrl:`${import.meta.env.VITE_BACK_END_API}/api`,
    credentials: "include",
    prepareHeaders: (headers, { getState }) => {
      headers.set("Accept", "application/json");
      const token = getState().auth.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
    tagTypes: ["productImagesApi"],
  }),
  endpoints: (builder) => ({
    getProductImagesById: builder.query({
      query: (id) => ({
        url: `/images/${id}`,
        method: "GET",
        credentials: "include",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: (result, error, id) => [{ type: "productImagesApi", id }],
    }),
    addProductImages: builder.mutation({
      query: ({id,data}) => {
        const formData = new FormData();
        data.forEach((file) => {
          formData.append("images[]", file);
        });
        return {
          url: `images/upload/${id}`,
          method: "POST",
          body: formData,
          credentials: "include",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json",
          },
        };
      },
      invalidatesTags: () => ["productImagesApi"],
    }),
    deleteProductImages: builder.mutation({
      query: (id) => ({
        url: `images/delete/${id}`,
        method: "DELETE",
        credentials: "include",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          Accept: "application/json",
        },
      }),
      invalidatesTags: (result, error, id) => [{ type: "productImagesApi", id }],
    }),
  }),
});

export const {
useAddProductImagesMutation,
useGetProductImagesByIdQuery,
useDeleteProductImagesMutation
} = productImagesApi;
