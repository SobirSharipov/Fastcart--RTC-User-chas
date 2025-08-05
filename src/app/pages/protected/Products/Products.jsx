import React, { useState } from 'react'
import { Link } from 'react-router'
import { useDeleteProductsMutation, useEditupdateMutation, useGetBrandQuery, useGetColorQuery, useGetProductsQuery, useGetSubCategoryQuery } from '../../../../features/reducer/createSlice';
import axios from 'axios';
import { Button, Input, Modal } from 'antd';
import { set } from 'react-hook-form';

const Products = () => {
  let { data, refetch } = useGetProductsQuery()
  console.log(data);
  let [Deletpro] = useDeleteProductsMutation()
  let [Search, setSearch] = useState("")

  async function ChecUser(id, currentValue) {
    try {
      await axios.put(`https://store-api.softclub.tj/Product/update/${id}`, {
        hasDiscount: !currentValue
      });
    } catch (error) {
      console.error(error);
    }
  }


  async function Delete(id) {
    try {
      const res = await Deletpro(id).unwrap();
      console.log("Deleted:", res);
      refetch();
    } catch (err) {
      console.error("DELETE ERROR:", err);
    }
  }


  const [isModalOpen, setIsModalOpen] = useState(false);
  let [EditName, setEditName] = useState("")
  let [idx, setidx] = useState(null)
  let [BrandId, setBrandId] = useState(null)
  let [ColorId, setColorId] = useState(null)
  let [Price, setPrice] = useState("")
  let [Size, setSize] = useState("")
  let [Quantity, setQuantity] = useState("")
  let [Code, setCode] = useState("")
  let [Description, setDescription] = useState("")
  let [discountPrice, setDiscountPrice] = useState("")
  let [HasDiscount, setHasDiscount] = useState(false)
  let [SubCategoryId, setSubCategoryId] = useState(null)

  const [updateProduct] = useEditupdateMutation();
console.log(SubCategoryId, BrandId, ColorId,  HasDiscount);



  const showModal = (el) => {
    setIsModalOpen(true);
    setEditName(el.productName);
    setBrandId(el.brandId);
    setColorId(el.colorId);
    setPrice(el.price);
    setSize(el.size);
    setQuantity(el.quantity);
    setCode(el.code?.toString() || "");
    setDescription(el.description?.toString() || "");
    setDiscountPrice(el.discountPrice);
    setSubCategoryId(el.subcategoryId);
    setHasDiscount(el.hasDiscount);
    setidx(el.id);
    console.log(el);

  };
  async function EditProduct() {
    let newEdit = {
      id: idx,
      productName: EditName,
      code: Code, 
      description: Description,
      price: Price,
      quantity: Quantity,
      hasDiscount: HasDiscount,
      discountPrice: discountPrice,
      size: Size,
      colorId: ColorId,
      subCategoryId: SubCategoryId,
      brandId: BrandId
    }

    try {
      await updateProduct(newEdit).unwrap();
      refetch();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error updating product:', error);
    }
  }

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const { data: color } = useGetColorQuery();

  const { data: subCategory } = useGetSubCategoryQuery();
  const { data: Brand } = useGetBrandQuery();

  const [selectedColorId, setSelectedColorId] = useState(null);


  return (
    <div>


      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={EditProduct}
        onCancel={handleCancel}
      >
        <Input placeholder='Product Name' value={EditName} onChange={(e) => setEditName(e.target.value)} /> <br /><br />
        <Input placeholder='Code' value={Code} onChange={(e) => setCode(e.target.value)} /> <br /><br />
        <Input placeholder='Price' value={Price} onChange={(e) => setPrice(e.target.value)} /> <br /><br />
        <Input placeholder='Description' value={Description} onChange={(e) => setDescription(e.target.value)} /> <br /><br />
        <select value={HasDiscount} onChange={(e) => setHasDiscount(e.target.value)} className='w-full  p-[8px] border border-gray-200 rounded-lg'>
          <option value="">Select Discount</option>
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select><br /><br />
        <Input placeholder='Quantity' value={Quantity} onChange={(e) => setQuantity(e.target.value)} /> <br /><br />
        <Input placeholder='Discount Price' value={discountPrice} onChange={(e) => setDiscountPrice(e.target.value)} /> <br /><br />
        <select value={SubCategoryId} onChange={(e) => setSubCategoryId(e.target.value)} className='w-full  p-[8px] border border-gray-200 rounded-lg'>
          {subCategory?.data?.map(el => (
            <option key={el.id} value={el.id}>{el.subCategoryName}</option>
          ))}
        </select> <br /><br />
        <select value={BrandId} onChange={(e) => setBrandId(e.target.value)} className='w-full  p-[8px] border border-gray-200 rounded-lg'>
          {Brand?.data?.map(el => (
            <option key={el.id} value={el.id}>{el.brandName}</option>
          ))}
        </select> <br /><br />
        <select value={ColorId} onChange={(e) => setColorId(e.target.value)} className='border border-gray-300 w-full rounded p-[8px]'>
          {color?.data?.map(el => (
            <option key={el.id} value={el.id}>{el.colorName}</option>
          ))}
        </select>

      </Modal>



      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Products</h2>
          <Link to={'/AddProducts'}>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded">
              + Add order
            </button>
          </Link>
        </div>

        <div className='flex justify-between items-center  my-[20px]'>
          <div className="flex items-center  mb-4 w-[50%] gap-2">
            <input
              type="text"
              placeholder="Search..."
              className="border border-gray-300 rounded px-3 py-2 w-[75%] text-sm"
              value={Search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select className="border border-gray-300 rounded px-3 py-2 text-sm">
              <option>Newest</option>
            </select>
          </div>
          <div className='flex gap-2 text-blue-600'>

            <button className='border hover:bg-blue-600 hover:text-white px-3 py-2 rounded'>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
              </svg>

            </button>
            <button className='border hover:bg-red-600 hover:text-white px-3 py-2 rounded'>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
              </svg>

            </button>
          </div>
        </div>

        <div className="overflow-x-auto shadow-2xs rounded">
          <table className="min-w-full text-sm divide-y divide-gray-200">
            <thead className="bg-gray-50 text-gray-600 text-left">
              <tr>
                <th className="p-3">
                  <input type="checkbox" />
                </th>
                <th className="p-3">Product</th>
                <th className="p-3">Inventory</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data && data?.data?.products?.filter(el => el.productName.toLowerCase().includes(Search.toLowerCase())).map(item => {
                return (

                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="p-3">
                      <input type="checkbox" checked={item.hasDiscount} onChange={() => ChecUser(item.id, item.hasDiscount)} />
                    </td>
                    <td className="p-3 flex items-center gap-2 font-medium text-2xl">
                      <img
                        src={`https://store-api.softclub.tj/images/${item.image}`}
                        alt={item.productName}
                        className="w-10 h-10 rounded object-cover"
                      />
                      {item.productName}
                    </td>
                    <td className="p-3">{item.hasDiscount ? "in stock" : "Out of Stock"} </td>
                    <td className="p-3">{item.categoryName}</td>
                    <td className="p-3">${item.price}</td>
                    <td className="p-3 space-x-2">
                      {/* <Link to={`EditProducts/${item.id}`}>
                        <span className="text-blue-500 cursor-pointer">🖋️</span>
                        </Link> */}
                      <span onClick={() => showModal(item)} className="text-blue-500 cursor-pointer">🖋️</span>
                      <span onClick={() => Delete(item.id)} className="text-red-500 cursor-pointer">🗑️</span>
                    </td>
                  </tr>
                )
              })}


            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <button className="px-2 py-1 rounded hover:bg-gray-200">←</button>
            <button className="px-3 py-1 rounded hover:bg-gray-200">1</button>
            <button className="px-3 py-1 rounded bg-blue-100 text-blue-700 font-medium">2</button>
            <button className="px-3 py-1 rounded hover:bg-gray-200">3</button>
            <button className="px-3 py-1 rounded hover:bg-gray-200">4</button>
            <span className="px-2">…</span>
            <button className="px-3 py-1 rounded hover:bg-gray-200">24</button>
            <button className="px-2 py-1 rounded hover:bg-gray-200">→</button>
          </div>
          <span>274 Results</span>
        </div>
      </div>

    </div>
  )
}

export default Products