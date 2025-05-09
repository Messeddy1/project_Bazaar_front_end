import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const categoryApi = createApi({
  reducerPath: "categoryApi",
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
    tagTypes: ["Category"],
  }),
  endpoints: (builder) => ({
    updateCategory: builder.mutation({
      query: ({ id, formData }) => {
        return {
          url: `category/${id}`,
          method: "POST",
          body: formData,
          credentials: "include",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json",
          },
        };
      },
      invalidatesTags: (result, error, { id }) => [{ type: "Category", id }],
    }),

    deleteCategory: builder.mutation({
      query: (id) => ({
        url: `category/${id}`,
        method: "DELETE",
        credentials: "include",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Category", id }],
    }),
    AddCategory: builder.mutation({
      query: (data) => {
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        if (data.photo) {
          formData.append("photo", data.photo);
        }
        return {
          url: "/category",
          method: "POST",
          body: formData,
          credentials: "include",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json",
          },
        };
      },
      invalidatesTags: (result, error, { id }) => [{ type: "Category", id }],
    }),
    getCategory: builder.query({
      query: () => ({
        url: "/category",
        method: "GET",
        credentials: "include",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: (result, error, id) => [{ type: "Category", id }],
    }),
    getOneCategory: builder.query({
      query: (id) => ({
        url: `/category/${id}`,
        method: "GET",
        credentials: "include",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: (result, error, id) => [{ type: "Category", id }],
    }),
  }),
});

export const {
  useAddCategoryMutation,
  useGetCategoryQuery,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetOneCategoryQuery,
} = categoryApi;
