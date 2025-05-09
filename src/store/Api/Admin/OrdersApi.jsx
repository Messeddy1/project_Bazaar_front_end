import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const ordersApi = createApi({
  reducerPath: "ordersApi",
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
  }),
  tagTypes: ["orders"],
  endpoints: (builder) => ({
    getAllOrders: builder.query({
      query: ({ page, sort, search, per_page }) => ({
        url: `/orders?per_page=${per_page}&page=${page}&search=${search}&sort=${sort}`,
        method: "GET",

      }),
      providesTags: (result, error, id) => [{ type: "orders", id }],
    }),
    getMyOrders: builder.query({
      query: (id) => ({
        url: `/orders/${id}`,
        method: "GET",

      }),
      providesTags: (result, error, id) => [{ type: "orders", id }],
    }),
    addOrder: builder.mutation({
      query: (data) => {
        const formData = new FormData();
        formData.append("phone_number", data.phone_number);
        formData.append("address", data.address);
        formData.append("city", data.city);
        formData.append("zip", data.zip);
        return {
          url: "/orders",
          method: "POST",
          body: formData,
        };
      },
      invalidatesTags: () => ["products"],
    }),
    deleteorder: builder.mutation({
      query: (id) => ({
        url: `/orders/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [{ type: "orders", id }],
    }),
  }),
});

export const {
    useGetAllOrdersQuery,
    useGetMyOrdersQuery,
    useAddOrderMutation,
    useDeleteorderMutation,
} = ordersApi;
