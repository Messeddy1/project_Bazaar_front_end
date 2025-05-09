import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const cartlistApi = createApi({
  reducerPath: "cartlistApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_BACK_END_API}/api`,
    credentials: "include",
    prepareHeaders: (headers, { getState }) => {
      headers.set("Accept", "application/json");
      headers.set("Content-Type", "application/json");
      headers.set("X-Requested-With", "XMLHttpRequest");
      const token = getState().auth.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["cartlist"],

  endpoints: (builder) => ({
    getcartlist: builder.query({
      query: () => ({
        url: `/cartlist`,
        method: "GET",
      }),
    }),

    addToCartlist: builder.mutation({
      query: (data) => {
        return {
          url: `/cartlist`,
          method: "POST",
          body: JSON.stringify({
            quantity: data.quantity,
            product_id: data.product_id,
            color_id: data.color_id,
            size_id: data.size_id,
          }),
        };
      },
      invalidatesTags: () => ["cartlist"],
    }),

    removeFrocartlist: builder.mutation({
      query: (id) => ({
        url: `cartlist/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [{ type: "cartlist", id }],
    }),

    updateCartlist: builder.mutation({
      query: (data) => ({
        url: `/cartlist/${data.id}`,
        method: "PUT",
        body: JSON.stringify({ quantity: data.quantity }),
        headers: {
          "Content-Type": "application/json",
        },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "cartlist", id }],
    }),
  }),
});

export const {
  useAddToCartlistMutation,
  useGetcartlistQuery,
  useRemoveFrocartlistMutation,
  useUpdateCartlistMutation,
} = cartlistApi;
