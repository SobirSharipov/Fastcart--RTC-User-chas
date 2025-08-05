import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import TextField from '@mui/material/TextField';
import img from '../../../../shared/images/img1 (5).png';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import DoneOutlineIcon from '@mui/icons-material/DoneOutline';
import {
  useAddProductMutation,
  useEditupdateMutation,
  useGetBrandQuery,
  useGetByidQuery,
  useGetColorQuery,
  useGetProductsQuery,
  useGetSubCategoryQuery
} from '../../../../features/reducer/createSlice';

const EditProducts = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedColorId, setSelectedColorId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  console.log(selectedColorId);


  const { data, isLoading } = useGetByidQuery(id);
  const { data: subCategory } = useGetSubCategoryQuery();
  const { data: Brand } = useGetBrandQuery();
  const { data: color } = useGetColorQuery();
  const [updateProduct] = useEditupdateMutation();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch
  } = useForm({
    defaultValues: {
      productName: '',
      code: '',
      description: '',
      subcategory: '',
      BrandId: '',
      price: '',
      discount: '',
      quantity: '',
      size: '',
      weight: '',
      hasDiscount: false
    }
  });

  useEffect(() => {
    if (data?.data) {
      const d = data.data;
      reset({
        productName: d.productName || '',
        code: d.code || '',
        description: d.description || '',
        subcategory: d.subcategoryId || '',
        BrandId : d.brandId || '',
        price: d.price || '',
        discount: d.discount || '',
        quantity: d.quantity || 1,
        size: d.size || '',
        weight: d.weight || '',
        hasDiscount: d.hasDiscount || false,
        colorId: d.colorId || '',
        id: d.id || ''
      });
      setSelectedColorId(d.colorId);
    }
  }, [data, reset]);

  const onSubmit = async (data) => {
   const newProduct = {
        id: id,
        productName: data.productName,
        code: data.code,
        description: data.description,
        price: data.price,
        quantity: data.quantity,
        hasDiscount: data.hasDiscount,
        discountPrice: data.discountPrice,
        size: data.size,
        weight: data.weight,
        brandId: data.brandId,
        subCategoryId: data.subCategoryId,
        colorId: selectedColorId,
      };

    try {
      await updateProduct(newProduct).unwrap();
      navigate('/Products');
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className='flex justify-between items-center p-4'>
        <p className='font-bold text-3xl'>
          <Link to='/Products'>
            <span className='text-blue-500 text-4xl mx-[20px]'>←</span> Products
          </Link> / Edit Products
        </p>
        <div className='flex justify-between items-center w-[30%] my-[20px]'>
          <button type='button' onClick={() => navigate('/Products')} className='p-[10px] border w-[45%] rounded border-blue-600 font-bold text-blue-600'>Cancel</button>
          <button type='submit' className='p-[10px] border w-[45%] rounded border-blue-600 font-bold bg-blue-600 text-white'>Save</button>
        </div>
      </div>

      <div className='flex justify-between'>
        <div className='w-[70%] p-[20px]'>
          <p className='font-bold text-3xl'>Information</p>

          <div className='flex gap-[20px] my-[20px]'>
            <TextField
              {...register('productName')}
              className='w-[70%]'
              variant='outlined'

            />
            <TextField
              {...register('code')}
              className='w-[30%]'
              variant='outlined'

            />
          </div>

          <div className='border border-gray-500 rounded'>
            <img src={img} alt='' />
            <textarea
              {...register('description')}
              className='w-[100%] lg:h-[180px] h-[100px] p-[20px]'
              placeholder='Description'
            ></textarea>
          </div>

          <div className='flex gap-[30px] items-center my-[20px]'>
            <select {...register('subcategory')} className='w-full md:w-1/2 px-4 py-3 border border-gray-200 rounded-lg'>
              {subCategory?.data?.map(el => (
                <option key={el.id} value={el.id}>{el.subCategoryName}</option>
              ))}
            </select>

            <select {...register('Brands')} className='w-full md:w-1/2 px-4 py-3 border border-gray-200 rounded-lg'>
              {Brand?.data?.map(el => (
                <option key={el.id} value={el.id}>{el.brandName}</option>
              ))}
            </select>
          </div>

          <div>
            <div className='flex justify-between items-center my-[20px] p-[10px] rounded border-gray-500 border'>
              <p className='font-bold'>Price</p>
              <select {...register('hasDiscount')} className='border border-gray-300 w-[20%] rounded p-[10px]'>
                <option value='true'>Yes</option>
                <option value='false'>No</option>
              </select>
            </div>

            <div className='flex justify-between  my-[20px]'>
              <TextField {...register('price')} className='w-[30%]' variant='outlined'  />
              <TextField {...register('discount')} className='w-[30%]' variant='outlined' />
              <TextField {...register('quantity')} className='w-[30%]' variant='outlined'  />
            </div>
          </div>

          <div>
            <div className='flex justify-between items-center my-[20px] p-[10px] rounded border-gray-500 border'>
              <div>
                <p className='font-bold text-2xl'>Different Options</p>
                <p className='text-gray-600'>This product has multiple options</p>
              </div>
              <FormControlLabel control={<Switch />} />
            </div>
          </div>

          <div>
            <p className='font-bold text-2xl'>Options</p>
            <div className='flex justify-between  my-[20px]'>
              <TextField {...register('size')} className='w-[48%]' variant='outlined'  />
              <TextField {...register('weight')} className='w-[48%]' variant='outlined' />
            </div>
          </div>
        </div>

        <div className='w-[30%] p-[20px]'>
          <div className='border border-gray-400 rounded p-[20px]'>
            <p className='flex justify-between  mx-[20px] font-bold text-2xl'>
              Colour: <span className='text-blue-500'>✓ Create new</span>
            </p>
           <select {...register('colorId')} className='border border-gray-300 w-full rounded p-[10px]'>
             {color?.data?.map(el => (
               <option key={el.id} value={el.id}>{el.colorName}</option>
             ))}
           </select>
          </div>

          <div className='border border-gray-400 rounded p-[20px] my-[20px]'>
            <p className=' font-bold text-2xl'>Tags</p>
            <div className=' flex gap-[20px] items-center my-[20px]'>
              <TextField className='w-[100%]' variant='outlined' label='Tags name' />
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

          {/* <div>
            <p className='font-bold text-3xl'>Images</p>
            <div className='flex justify-between items-center my-[20px]'>
              <input
                type='file'
                accept='image/*'
                onChange={(e) => setSelectedFile(e.target.files[0])}
                className='w-[100%] border border-gray-300 rounded p-[10px]'
              />
            </div>

            {!selectedFile && (
              <img
                src={
                  data?.data?.img ||
                  data?.data?.images?.[0] ||
                  data?.data?.images?.[0]?.url ||
                  ''
                }
                alt='Current product'
                className='w-full h-[300px] object-cover mt-[10px] border rounded'
              />
            )}
          </div> */}
        </div>
      </div>
    </form>
  );
};

export default EditProducts;