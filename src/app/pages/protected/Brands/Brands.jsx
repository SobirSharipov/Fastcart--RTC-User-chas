import React, { useState } from 'react'
import { Link, useLocation } from 'react-router';
import { useAddBrandMutation, useDeleteBrandMutation, useEditBrendMutation, useGetBrandQuery } from '../../../../features/reducer/createSlice';
import { Input, Modal } from 'antd';

const Brands = () => {

    let { data: Brand, refetch } = useGetBrandQuery()
    let [Delete] = useDeleteBrandMutation()
    let [Breydnew]=useAddBrandMutation()
    let [EditBrend] = useEditBrendMutation()
    let location = useLocation();
    let currentPath = location.pathname;

    async function DeletBrend(id) {
        try {
            const res = await Delete(id).unwrap();
            console.log("Deleted:", res);
            refetch();
        } catch (err) {
            console.error("DELETE ERROR:", err);
        }

    }

    const [Addname, setAddName] = useState("")
    async function AddBrend() {
        let newBrand = {
            BrandName: Addname
        }
        await Breydnew(newBrand);
        refetch();
        setAddName("");
    }



    const [isModalOpen, setIsModalOpen] = useState(false);
    let [Editname, setEditName] = useState("")
    let [idx,setidx] = useState(null)
    const showModal = (el) => {
        setIsModalOpen(true);
        setEditName(el.brandName);
        setidx(el.id)
    };

    async function Update() {
        let newBrand = {
            id: idx,
            BrandName: Editname
        }
        await EditBrend(newBrand);
        refetch();
        setIsModalOpen(false);
    }

    const handleOk = () => {
        setIsModalOpen(false);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    let [Search, setSearch] = useState("")


    return (
        <div>
            <Modal
                title="Basic Modal"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={Update}
                onCancel={handleCancel}
            >
               <Input value={Editname} onChange={(e) => setEditName(e.target.value)}></Input>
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


            </div>
              <div>
                <input className='border border-gray-300 rounded-md p-2 lg:w-[59%] w-[90%] ml-[20px]' type="text" value={Search} onChange={(e) => setSearch(e.target.value)} placeholder='Search...' />
            </div>
            <div className="lg:flex  justify-around items-start p-4 gap-4">
                <table className="lg:w-[60%] w-full border border-gray-300 shadow-lg rounded-md overflow-hidden">
                    <thead className="bg-blue-100 text-blue-700">
                        <tr>
                            <th className="p-3 text-left border-b border-gray-300">Brands</th>
                            <th className="p-3 text-left border-b border-gray-300">Action</th>
                        </tr>
                    </thead>
                    <tbody className="">
                        {Brand && Brand.data.filter(el => el.brandName.toLowerCase().includes(Search.toLowerCase())).map(el => (
                            <tr
                                key={el.id}
                                className="hover:bg-gray-100 transition duration-200"
                            >
                                <td className="p-3 border-b border-gray-200">{el.brandName}</td>
                                <td className="p-3 border-b border-gray-200">
                                    <div className="flex  gap-4">
                                        <button onClick={() => showModal(el)} className="text-blue-600 hover:text-blue-800 transition">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={1.5}
                                                stroke="currentColor"
                                                className="w-6 h-6"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                                                />
                                            </svg>
                                        </button>
                                        <button onClick={() => DeletBrend(el.id)} className="text-red-600 hover:text-red-800 transition">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={1.5}
                                                stroke="currentColor"
                                                className="w-6 h-6"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className='lg:w-[35%] lg:mt-0 mt-[30px] rounded border p-[20px]'>
                    <p className='font-bold text-3xl'>Add new brand</p>
                    <input value={Addname} onChange={(e) => setAddName(e.target.value)} placeholder='Brand name' type="text" className='border border-gray-300 p-2 rounded-md w-full my-[20px]' />
                    <div className='flex justify-end items-center my-[20px]'>
                        <button onClick={AddBrend} className='bg-blue-600 hover:bg-blue-700 w-[40%] text-white text-sm px-4 py-2 rounded'>
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Brands