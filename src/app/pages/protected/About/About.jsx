import React, { use, useState } from 'react'
import { useAddCategoryMutation, useDeleteCategoryMutation, useEditCategoryMutation, useGetCategoryQuery } from '../../../../features/reducer/createSlice';
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, useLocation } from 'react-router';
import { Button, Input, Modal } from 'antd';

const About = () => {
  let { data, refetch } = useGetCategoryQuery()
  console.log(data);
  let [Delete] = useDeleteCategoryMutation()

  let location = useLocation();
  let currentPath = location.pathname;

  async function DeleteCategory(id) {
    try {
      const res = await Delete(id).unwrap();
      console.log("Deleted:", res);
      refetch();
    } catch (err) {
      console.error("DELETE ERROR:", err);
    }
  }
  let [Search, setSearch] = useState("")

  let [AddCategory] = useAddCategoryMutation()
  const [isModalOpen, setIsModalOpen] = useState(false);


  async function NewCategory(e) {
    e.preventDefault()
    let target = e.target
    let formData = new FormData()
    formData.append("CategoryImage", target["Addimg"].files[0])
    formData.append("CategoryName", target["Addname"].value)
    await AddCategory(formData)
    refetch();
    setIsModalOpen(false);
    target.reset();
  }
  const [OpenEdit, setOpenEdit] = useState(false);
  let [Editname, setEditName] = useState("")
  let [idx, setidx] = useState(null)
  let [UpdateCategory] = useEditCategoryMutation()

  async function EditCategory(e) {
    e.preventDefault()
    let target = e.target
    let formData = new FormData()
    formData.append("CategoryImage", target["Editimg"].files[0])
    formData.append("CategoryName", target["Editname"].value)
    formData.append("Id", idx)
    
    await UpdateCategory(formData)
    refetch();
    setOpenEdit(false);
    
  }


  const showModal = (el) => {
    setOpenEdit(true);
    setEditName(el.categoryName);
    setidx(el.id);
    // setEditImg(el.categoryImage);
  };


  const handleOk = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setOpenEdit(false);
  };

  return (
    <div>

      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={NewCategory}>

          <input className='border p-2 rounded w-full' type="file" name='Addimg' /> <br /><br />
          <input className='border p-2 rounded w-full' type="text" name='Addname' /> <br /><br />
          <button className='bg-blue-500 text-white p-2 rounded w-full' name='submit'>Save</button>
        </form>
      </Modal>


      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={OpenEdit}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={EditCategory}>

          <input className='border p-2 rounded w-full' type="file" name='Editimg' /> <br /><br />
          <input className='border p-2 rounded w-full' type="text" name='Editname' value={Editname} onChange={(e) => setEditName(e.target.value)} /> <br /><br />
          <button className='bg-blue-500 text-white p-2 rounded w-full' name='submit'>Save</button>
        </form>
      </Modal>



      <div className='lg:flex grid gap-[30px] justify-between items-center p-4'>
        <div className='flex gap-4'>
          <Link to={'/About'}>
            <button
              className={`font-bold  py-2 px-4 rounded 
        ${currentPath === '/About' ? 'bg-blue-100 text-blue-700' : 'bg-white hover:bg-[#DBEAFE] hover:text-blue-700'}`}>
              Categories
            </button>
          </Link>

          <Link to={'/SubCategory'}>
            <button
              className={`font-bold  py-2 px-4 rounded 
        ${currentPath === '/SubCategory' ? 'bg-blue-100 text-blue-700' : 'bg-white hover:bg-[#DBEAFE] hover:text-blue-700'}`}>
              SubCategory
            </button>
          </Link>

          <Link to={'/Brands'}>
            <button
              className={`font-bold  py-2 px-4 rounded 
        ${currentPath === '/Brands' ? 'bg-blue-100 text-blue-700' : 'bg-white hover:bg-[#DBEAFE] hover:text-blue-700'}`}>
              Brands
            </button>
          </Link>
        </div>
        <Button type="primary" onClick={handleOk}>
          + Add Category
        </Button>

      </div>
      <div className='flex justify-between items-center my-[20px] w-[85%] mx-auto  rounded border-gray-500 border'>
        <input value={Search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder='Search.....' className='p-[10px] w-full' />
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>

      </div>
      <div className='flex flex-wrap gap-[30px] text-center w-[90%] mx-auto '>
        {data && data.data.filter(item => item.categoryName.toLowerCase().includes(Search.toLowerCase())).map(item => {
          return (
            <div className='lg:w-[15%] mx-auto relative my-4 p-4 border border-gray-400 rounded shadow-lg group object-contain  transition duration-300 group-hover:scale-105' key={item.id}>
              <div className='absolute z-30 lg:ml-31 ml-20 '>
                <ModeEditOutlineIcon onClick={() => showModal(item)} className=' cursor-pointer text-blue-500 transition duration-300' /><br />
                <DeleteIcon onClick={() => DeleteCategory(item.id)} className=' cursor-pointer text-red-500 transition duration-300 ml-2' />
              </div>
              <img
                src={`https://store-api.softclub.tj/images/${item.categoryImage}`}
                alt={item.categoryName}
                className='w-[70%] mx-auto h-[100px] '
              />
              <div className='mt-4  w-[100%] flex justify-center items-center'>

                <h2 className='text-md font-semibold w-[100%]  '>{item.categoryName}</h2>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default About