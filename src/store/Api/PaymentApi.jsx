import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const paymentApi = createApi({
  reducerPath: "paymentApi",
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
  tagTypes: ["payment"],

  endpoints: (builder) => ({
    addPyament: builder.mutation({
      query: ({orderId}) => {
        const formdata =new FormData()
        formdata.append("order_id", orderId);
        return {
          url: "/create-payment-intent",
          method: "POST",
          body: formdata,
        };
      },
      invalidatesTags: ["payments"],
    }),
  }),
});

export const { useAddPyamentMutation } = paymentApi;
