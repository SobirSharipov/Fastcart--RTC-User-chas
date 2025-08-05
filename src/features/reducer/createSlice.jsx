import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const UserApi = createApi({
    reducerPath: "apiUser",
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://store-api.softclub.tj/',
        prepareHeaders: (headers, { getState }) => {
            const token = localStorage.getItem('access_token')
            if (token) {
                headers.set('authorization', `Bearer ${token}`)
            }
            headers.set('X-App-Version', '1.2.3')
            return headers
        },
    }),
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: () => `Product/get-products`,
        }),
        getSubCategory: builder.query({
            query: () => `SubCategory/get-sub-category`,
        }),
        getBrand: builder.query({
            query: () => `Brand/get-brands`,
        }),
        getColor: builder.query({
            query: () => `Color/get-colors`,
        }),
        getCategory: builder.query({
            query: () => `Category/get-categories`,
        }),
        loginUser: builder.mutation({
            query: (UserData) => ({
                url: `Account/login`,
                method: "POST",
                body: UserData,
            }),
        }),
        deleteProducts: builder.mutation({
            query: (id) => ({
                url: `Product/delete-product?id=${id}`,
                method: "DELETE",
            }),
        }),
        deleteCategory: builder.mutation({
            query: (id) => ({
                url: `Category/delete-category?id=${id}`,
                method: "DELETE",
            }),
        }),
        deleteBrand: builder.mutation({
            query: (id) => ({
                url: `Brand/delete-brand?id=${id}`,
                method: "DELETE",
            }),
        }),
        deleteSubCategory: builder.mutation({
            query: (id) => ({
                url: `SubCategory/delete-sub-category?id=${id}`,
                method: "DELETE",
            }),
        }),
        AddProduct: builder.mutation({
            query: (data) => ({
                url: `Product/add-product`,
                method: "POST",
                body: data,
            }),
        }),
        AddCategory: builder.mutation({
            query: (data) => ({
                url: `Category/add-category`,
                method: "POST",
                body: data,
            }),
        }),
        AddBrand: builder.mutation({
            query: (data) => ({
                url: `Brand/add-brand?BrandName=${data.BrandName}`,
                method: "POST",
                body: data,
            }),
        }),
        AddSubCategory: builder.mutation({
            query: ({ CategoryId, subCategoryName }) => ({
                url: `SubCategory/add-sub-category?CategoryId=${CategoryId}&SubCategoryName=${subCategoryName}`,
                method: "POST",
                body: { CategoryId, subCategoryName },
            }),
        }),
        AddColor: builder.mutation({
            query: (data) => ({
                url: `Color/add-color?ColorName=${data.ColorName}`,
                method: "POST",
                body: { ColorName: data.ColorName },
            }),
        }),
        EditBrend: builder.mutation({
            query: (data) => ({
                url: `Brand/update-brand?Id=${data.id}&BrandName=${data.BrandName}`,
                method: "PUT",
                body: data,
            }),
        }),
        EditCategory: builder.mutation({
            query: (data) => ({
                url: `Category/update-category`,
                method: "PUT",
                body: data,
            }),
        }),
        EditSubCategory: builder.mutation({
            query: (data) => ({
                url: `SubCategory/update-sub-category?Id=${data.id}&CategoryId=${data.CategoryId}&SubCategoryName=${data.SubCategoryName}`,
                method: "PUT",
                body: data,
            }),
        }),
        Editupdate: builder.mutation({
            query: (data) => ({
                url: `Product/update-product?Id=${data.id}
                &BrandId=${data.brandId}
                &ColorId=${data.colorId}
                &ProductName=${data.productName}
                &Description=${data.description}
                &Quantity=${data.quantity}
                &Weight=${data.weight}
                &Size=${data.size}
                &Code=${data.code}
                &Price=${data.price}
                &HasDiscount=${data.hasDiscount}
                &DiscountPrice=${data.discountPrice}
                &SubCategoryId=${data.subCategoryId}`,
                method: "PUT",
                body: data,
            }),
        }),
        getByid:builder.query({
            query:(id)=>`Product/get-product-by-id?id=${id}`
        })
    }),
});

export const { useAddColorMutation, useEditupdateMutation,useGetByidQuery, useEditSubCategoryMutation, useEditCategoryMutation, useAddSubCategoryMutation, useEditBrendMutation, useAddBrandMutation, useDeleteSubCategoryMutation, useDeleteBrandMutation, useAddCategoryMutation, useDeleteCategoryMutation, useGetProductsQuery, useLoginUserMutation, useDeleteProductsMutation, useAddProductMutation, useGetSubCategoryQuery, useGetBrandQuery, useGetColorQuery, useGetCategoryQuery } = UserApi;