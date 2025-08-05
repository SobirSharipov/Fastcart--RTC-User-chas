import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import TextField from '@mui/material/TextField'
import img from '../../../../shared/images/img1 (5).png'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import DoneOutlineIcon from '@mui/icons-material/DoneOutline';
import { useAddColorMutation, useAddProductMutation, useGetBrandQuery, useGetColorQuery, useGetProductsQuery, useGetSubCategoryQuery } from '../../../../features/reducer/createSlice'
import { Button, Input, Modal } from 'antd';
const AddProducts = () => {
  let navigate = useNavigate()
  let [newColor, setcolor] = useState()
  const [selectedFile, setSelectedFile] = useState(null);

  let { data: subCategory } = useGetSubCategoryQuery()
  let { data: Brand } = useGetBrandQuery()
  let { data: color } = useGetColorQuery()
  let [AddProduct] = useAddProductMutation()
  let { data, refetch } = useGetProductsQuery()

  function handleColorClick(colorId) {
    setcolor(colorId);
  }

  function Add(e) {
    e.preventDefault()
    let target = e.target
    let formData = new FormData()

    formData.append("ProductName", target["name"].value)
    formData.append("Code", target["code"].value)
    formData.append("Description", target["description"].value)
    formData.append("SubCategoryId", target["subcategory"].value)
    formData.append("BrandId", target["Brands"].value)
    formData.append("Price", target["price"].value)
    formData.append("DiscountPrice", target["discount"].value)
    formData.append("Quantity", target["quantity"].value)
    formData.append("HasDiscount", target["hasDiscount"].value === "true")
    formData.append("Size", target["size"].value)
    formData.append("Weight", target["weight"].value)
    formData.append("ColorId", newColor)
    formData.append("Images", selectedFile)

    AddProduct(formData)
    navigate('/Products')
    refetch()

  }

  let [AddnewColor] = useAddColorMutation()
  const [isModalOpen, setIsModalOpen] = useState(false);
  let [Addcolor,setAddColor] = useState('')
  const showModal = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };
  async function AddColor(e) {
    e.preventDefault()
    let data = {
      ColorName: Addcolor
    }
    await AddnewColor(data)
    setAddColor('')
    setIsModalOpen(false)
  }

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };


  return (
    <div>


      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={AddColor}
        onCancel={handleCancel}
      >
        <Input placeholder='Color name' value={Addcolor} onChange={(e) => setAddColor(e.target.value)}></Input>
      </Modal>

      <form onSubmit={Add}>


        <div className='lg:flex grid gap-[30px] justify-between items-center p-4'>
          <p className='font-bold text-3xl'>
            <Link to={'/Products'}>
              <span className='text-blue-500 text-4xl mx-[20px]'>←</span>
              Products </Link>/ Add new
          </p>
          <div className='flex justify-between items-center lg:w-[30%] my-[20px]'>
            <button className='p-[10px] border w-[45%] rounded border-blue-600 font-bold text-blue-600'>Cancel</button>
            <button name='submit' className='p-[10px] border w-[45%] rounded border-blue-600 font-bold bg-blue-600 text-white'>Save</button>
          </div>
        </div>
        <div className='lg:flex justify-between'>
          <div className='lg:w-[70%]  p-[20px] '>
            <p className='font-bold text-3xl'>Information</p>
            <div className='flex gap-[20px] my-[20px] '>
              <TextField className='w-[70%]'
                variant="outlined"
                label="Product name"
                type="text"
                name='name'

              />
              <TextField className='w-[30%]'
                variant="outlined"
                label="Code"
                type="text"
                name='code'
              />
            </div>



            <div className='border border-gray-500 rounded '>
              <img src={img} alt="" />
              <textarea name='description' className='w-[100%] lg:h-[180px] h-[100px] p-[20px]  ' placeholder='Description'></textarea>
            </div>


            <div className='flex gap-[30px] items-center my-[20px]'>

              <select
                className='w-full md:w-1/2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition'
                name='subcategory'
              >
                {subCategory && subCategory.data.map(el => {
                  return (
                    <option value={el.id}>{el.subCategoryName}</option>

                  )
                })}
              </select>
              <select name='Brands' className='w-full md:w-1/2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition'>
                {Brand && Brand.data.map(el => {
                  return (
                    <option key={el.id} value={el.id}>{el.brandName}</option>
                  )
                })}
              </select>
            </div>



            <div>
              <div className='flex justify-between items-center my-[20px] p-[10px] rounded border-gray-500 border'>
                <p className='font-bold'>Price</p>
                <select name="hasDiscount" className='border border-gray-300 w-[20%] rounded p-[10px]'>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>
              <div className='flex justify-between  my-[20px]'>
                <TextField className='w-[30%]'
                  variant="outlined"
                  label="Price"
                  type="text"
                  name='price'
                />
                <TextField className='w-[30%]'
                  variant="outlined"
                  label="Discount"
                  type="text"
                  name='discount'
                />
                <TextField className='w-[30%]'
                  variant="outlined"
                  label="Quantity"
                  type="text"
                  name='quantity'
                />
              </div>
            </div>



            <div>
              <div className='flex justify-between items-center my-[20px] p-[10px] rounded border-gray-500 border'>
                <div>
                  <p className='font-bold text-2xl'>Different Options</p>
                  <p className='text-gray-600'>This product has multiple options</p>
                </div>
                <FormControlLabel
                  control={<Switch />}
                />
              </div>
            </div>


            <div>
              <p className='font-bold text-2xl'>Options</p>
              <div className='flex justify-between  my-[20px]'>
                <TextField className='w-[48%]'
                  variant="outlined"
                  label="Size"
                  type="text"
                  name='size'

                />
                <TextField className='w-[48%]'
                  variant="outlined"
                  label="Weight"
                  type="text"
                  name='weight'

                />
              </div>

            </div>


          </div>

          <div className='lg:w-[30%]  p-[20px] '>
            <div className='border border-gray-400 rounded p-[20px]'>
              <div className='flex justify-between  mx-[20px] font-bold text-2xl'>
                <p className='flex justify-between  mx-[20px] font-bold text-2xl'>Colour: </p>
                <button type="button" onClick={showModal} className='text-blue-500'>
                  ✓ Create new
                </button>
              </div>
              <div className='flex flex-wrap gap-[20px] w-[90%] mx-auto items-center my-[20px]'>
                {color && color.data.map(el => (
                  <div
                    key={el.id}
                    onClick={() => handleColorClick(el.id)}
                    style={{ backgroundColor: el.colorName }}
                    className='w-[30px] h-[30px] rounded-full border cursor-pointer'
                  />
                ))}
              </div>
            </div>

            <div className='border border-gray-400 rounded p-[20px] my-[20px]'>
              <p className=' font-bold text-2xl'>Tags</p>
              <div className=' flex gap-[20px] items-center my-[20px]'>
                <TextField className='w-[100%]'
                  variant="outlined"
                  label="Tags name"
                  type="text"

                />
                <button className=' border p-[13px] border-blue-600 rounded'>
                  <DoneOutlineIcon className='text-blue-500 text-3xl ' />
                </button>
              </div>
              <div className='flex flex-wrap gap-[20px] font-bold my-[20px]'>
                <button className='p-[5px] bg-gray-300 rounded px-[20px]'>T-Shirt X</button>
                <button className='p-[5px] bg-gray-300 rounded px-[20px]'>Men Clothes X</button>
                <button className='p-[5px] bg-gray-300 rounded px-[20px]'>Summer Collection X</button>
              </div>
            </div>

            <div>
              <p className='font-bold text-3xl'>Images</p>
              <div className='flex justify-between items-center my-[20px]'>
                <input
                  type="file"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  className="w-[100%] border border-gray-300 rounded p-[10px]"
                  name='img'
                />
              </div>

              {selectedFile && (
                <img
                  src={URL.createObjectURL(selectedFile)}
                  alt="Preview"
                  className="w-full h-[300px] object-cover mt-[10px] border rounded"
                />
              )}


            </div>
          </div>

        </div>
      </form>
    </div>
  )
}

export default AddProducts