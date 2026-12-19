import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const blogApi = createApi({
  reducerPath: "blogApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BACKEND_URI || (
      import.meta.env.DEV ? "http://localhost:4000" : "https://blogg-sfpb.onrender.com"
    ),
    credentials: "include",
  }),
  tagTypes: ['Blog'],

  endpoints: (builder) => ({
    addblog: builder.mutation({
      query: (data) => ({
        url: "/api/blog/createblog",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ['Blog'],
    }),

    publishblog: builder.mutation({
      query: (blogid) => ({
        url: "/api/blog/postblog",
        method: "POST",
        body: { blogid },
      }),
      invalidatesTags: ["Blog"],
    }),

    getownpost: builder.query({
      query: () => ({
        url: "/api/blog/getownblog",
        method: "GET",
      }),
      providesTags: ['Blog'],
    }),


    getallpost: builder.query({
      query: () => ({
        url: "/api/blog/getallblog",
        method: "GET",
      }),
      providesTags: ['Blog'],
    }),

    getidpost: builder.mutation({
      query: (body) => ({
        url: "/api/blog/getblogbyid",
        method: "POST",
        body:body
      })

    }),

    sendcomment: builder.mutation({
      query: (body) => ({
        url: "/api/comment/sendcomment",
        method: "POST",
        body:body
      }),
      invalidatesTags:["Blog"]

    }),

  }),
});

export const { useAddblogMutation, usePublishblogMutation, useSendcommentMutation, useGetidpostMutation, useGetownpostQuery, useGetallpostQuery } = blogApi;
