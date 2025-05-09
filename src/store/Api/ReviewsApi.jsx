import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const reviewApi = createApi({
  reducerPath: "reviewApi",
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
    tagTypes: ["reviews"],
  }),
  endpoints: (builder) => ({
    getReviews: builder.query({
      query: () => ({
        url: `/reviews`,
        method: "GET",
        credentials: "include",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: (result, error, id) => [{ type: "reviews", id }],
    }),
    addReview: builder.mutation({
      query: ({rating,comment,id}) => {
        const formData = new FormData();
        formData.append("rating", rating);
        formData.append("comment", comment);
        formData.append("product_id", id);
        return {
          url: "/reviews",
          method: "POST",
          body: formData,
          credentials: "include",
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json",
          },
        };
      },
      invalidatesTags: () => ["reviews"],
    }),
  }),
 
})

export const {useGetReviewsQuery,useAddReviewMutation} = reviewApi;
