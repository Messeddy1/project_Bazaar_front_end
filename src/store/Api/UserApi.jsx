import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
  reducerPath: "userApi",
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
  tagTypes: ["users"],
  endpoints: (builder) => ({
    updateName: builder.mutation({
      query: (userData) => ({
        url: `/users/updatename/${userData.id}`,
        method: "PUT",
        body: userData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "users", id }],
    }),
    updatePassword: builder.mutation({
      query: (userData) => ({
        url: `/users/updatepassword/${userData.id}`,
        method: "PUT",
        body: userData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "users", id }],
    }),
    deleteProfile: builder.mutation({
      query: (id) => ({
        url: `users/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "users", id }],
    }),
    forgetPassword: builder.mutation({
      query: (email) => ({
        url: "/forgot-password",
        method: "POST",
        body: { email },
      }),
      invalidatesTags: ["users"],
    }),
    resetPassword: builder.mutation({
      query: (data) => ({
        url: "/reset-password",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["users"],
    }),
    getUser: builder.query({
      query: () => ({
        url: "/user",
        method: "GET",
      }),
      providesTags: ["users"],
    }),
    getUsers: builder.query({
      query: (page) => ({
        url: `users?page=${page}`,
        method: "GET",
      }),
      providesTags: (result) =>
        result && result.data
          ? [
              ...result.data.map((user) => ({
                type: "users",
                id: user.id,
              })),
              { type: "users", id: "LIST" },
            ]
          : [{ type: "users", id: "LIST" }],
    }),
    updateUserRole: builder.mutation({
      query: ({ id, role }) => ({
        url: `/users/update-role/${id}`,
        method: "put",
        body: { role },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "users", id },
        { type: "users", id: "LIST" },
      ],
    }),
    verifyEmail: builder.mutation({
      query: () => ({
        url: `/email/verification-notification`,
        method: "POST",
      }),
      invalidatesTags: ["users"],
    }),
  }),
});

export const {
  useUpdateUserRoleMutation,
  useGetUsersQuery,
  useDeleteProfileMutation,
  useResetPasswordMutation,
  useUpdateNameMutation,
  useUpdatePasswordMutation,
  useGetUserQuery,
  useForgetPasswordMutation,
  useVerifyEmailMutation,
} = userApi;
