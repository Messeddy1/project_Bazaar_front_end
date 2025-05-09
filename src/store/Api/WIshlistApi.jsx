import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const wishlistApi = createApi({
  reducerPath: "wishlistApi",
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
    tagTypes: ["wishlist"],
  }),

  endpoints: (builder) => ({
    getWishList: builder.query({
      query: () => ({
        url: `/wishlist`,
        method: "GET",
        credentials: "include",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          Accept: "application/json",
        },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "wishlist", id }]
    }),
    addToWishList: builder.mutation({
        query: (id) => ({
          url: `/add-to-wishlist`,
          method: "POST",
          credentials: "include",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json",
          },
          body: id,
        }),
        invalidatesTags: () => [ "wishlist"],
    }),
    removeFromWishList: builder.mutation({
        query: ({ product_id, wishlist_id }) => ({
          url: `wishlists/${wishlist_id}/products/${product_id}`,
          method: "DELETE",
          credentials: "include",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json",
          },
        }),
        invalidatesTags: (result,error,id)=>[{type:"wishlists",id}]
    })

    })
  })

export const {useGetWishListQuery,useAddToWishListMutation,useRemoveFromWishListMutation} =
wishlistApi;
