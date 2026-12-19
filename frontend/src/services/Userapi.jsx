import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BACKEND_URI || (
      import.meta.env.DEV ? 'http://localhost:4000' : 'https://blogg-sfpb.onrender.com'
    ),
    credentials: 'include'
  }),

  endpoints: (builder) => ({
    registeruser: builder.mutation({
      query: (data) => ({
        url:"/api/user/register",
        method:"POST",
        body:data
      }),

    }),
    login: builder.mutation({
      query: (data) => ({
        url:"/api/user/login",
        method:"POST",
        body:data
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: '/api/user/logout',
        method: 'POST'
      })
    }),
    sendresetotp: builder.mutation({
      query: (data) => ({
        url:"/api/user/sendresetotp",
        method:"POST",
        body:data
      }),

    }),

getuser: builder.query({
      query: () => ({
        url:"/api/user/getuser",
        method:"GET",

      }),

    }),



  checkresetotp: builder.mutation({
      query: (data) => ({
        url:"/api/user/checkresetotp",
        method:"POST",
        body:data
      }),

    }),

    sendverifyotp: builder.mutation({
      query: (data) => ({
        url:"/api/user/sendverifyotp",
        method:"POST",
        body:data
      }),

    }),

    checkverifyotp: builder.mutation({
      query: (data) => ({
        url:"/api/user/checkverifyotp",
        method:"POST",
        body:data
      }),

    }),





    

    
    // GET /posts/:id
   
  }),
});

export const {useGetuserQuery, useRegisteruserMutation,useLoginMutation,useLogoutMutation,useCheckresetotpMutation ,useSendresetotpMutation, useSendverifyotpMutation, useCheckverifyotpMutation} = userApi;
