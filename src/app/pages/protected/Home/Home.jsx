import React from 'react'
import img0 from '../../../../shared/images/img1.svg'
import img from '../../../../shared/images/img1 (1).png'
import img1 from '../../../../shared/images/img1 (2).png'
import img2 from '../../../../shared/images/img1 (3).png'
import img3 from '../../../../shared/images/img1 (4).png'
import Reiting from '../../component/reiting'

const Home = () => {
  return (
    <div>
      <p className='font-bold text-5xl m-[40px]'>Dashboard</p>
      <div className='lg:flex lg:w-[100%] w-[90%] mx-auto justify-around my-[50px]'>
        <div className=' lg:w-[55%]'>
          <div className='lg:flex  justify-between items-center'>
            <div className='flex gap-[20px] items-center bg-[#FEF3F2] p-[20px] rounded'>
              <img src={img1} alt="" />
              <div>
                <p>Sales</p>
                <p className='font-bold text-3xl'>$152k</p>
              </div>
            </div>
            <div className='flex gap-[20px] items-center bg-[#FFFAEB] p-[20px] rounded'>
              <img src={img2} alt="" />
              <div>
                <p>Cost</p>
                <p className='font-bold text-3xl'>$99.7k</p>
              </div>
            </div>
            <div className='flex gap-[20px] items-center bg-[#F0FDF9] p-[20px] rounded'>
              <img src={img} alt="" />
              <div>
                <p>Profit</p>
                <p className='font-bold text-3xl'>$32.1k</p>
              </div>
            </div>
          </div>
          <Reiting/>
        </div>
        <div className='lg:w-[35%]  shadow rounded border-gray-500 p-[20px]'>
          <p className='flex justify-between font-bold lg:text-2xl mb-[20px]'>Top selling products <span>See All →</span></p>
          <div className='flex justify-between my-[30px] items-center'>
            <img src={img3} alt="" />
            <div>
              <p className='font-bold lg:text-2xl'>Healthcare Erbology</p>
              <p className='text-gray-600'>in Accessories</p>
            </div>
            <div>
              <p className='text-green-600 font-bold lg:text-2xl'>13,153</p>
              <p>in sales</p>
            </div>
          </div>
          <div className='flex justify-between my-[30px] items-center'>
            <img src={img3} alt="" />
            <div>
              <p className='font-bold lg:text-2xl'>Healthcare Erbology</p>
              <p className='text-gray-600'>in Accessories</p>
            </div>
            <div>
              <p className='text-green-600 font-bold lg:text-2xl'>13,153</p>
              <p>in sales</p>
            </div>
          </div>
          <div className='flex justify-between my-[30px] items-center'>
            <img src={img3} alt="" />
            <div>
              <p className='font-bold lg:text-2xl'>Healthcare Erbology</p>
              <p className='text-gray-600'>in Accessories</p>
            </div>
            <div>
              <p className='text-green-600 font-bold lg:text-2xl'>13,153</p>
              <p>in sales</p>
            </div>
          </div>
          <div className='flex justify-between my-[30px] items-center'>
            <img src={img3} alt="" />
            <div>
              <p className='font-bold lg:text-2xl'>Healthcare Erbology</p>
              <p className='text-gray-600'>in Accessories</p>
            </div>
            <div>
              <p className='text-green-600 font-bold lg:text-2xl'>13,153</p>
              <p>in sales</p>
            </div>
          </div>
          <div className='flex justify-between my-[30px] items-center'>
            <img src={img3} alt="" />
            <div>
              <p className='font-bold lg:text-2xl'>Healthcare Erbology</p>
              <p className='text-gray-600'>in Accessories</p>
            </div>
            <div>
              <p className='text-green-600 font-bold lg:text-2xl'>13,153</p>
              <p>in sales</p>
            </div>
          </div>
        </div>
      </div>


      <div className="flex flex-col gap-6 lg:flex-row lg:justify-around p-4">
  
        <div className="w-full lg:w-[45%] shadow border-gray-500 rounded p-[20px] overflow-x-auto">
          <p className="font-bold text-2xl mb-4">Recent Transactions</p>
          <table className="w-full min-w-[500px] mt-[20px] text-sm lg:text-center">
            <thead>
              <tr className="border-b-2 border-gray-300 text-gray-600">
                <th className="p-[10px]">Name</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-[20px] lg:font-bold">Jagarnath S.</td>
                <td>24.05.2023</td>
                <td>$124.97</td>
                <td>
                  <button className="bg-[#C4F8E2] text-[#06A561] w-[80%] p-[5px] rounded">Paid</button>
                </td>
              </tr>
              <tr>
                <td className="p-[20px] lg:font-bold">Anand G.</td>
                <td>23.05.2023</td>
                <td>$55.42</td>
                <td>
                  <button className="bg-[#E6E9F4] text-[#5A607F] w-[80%] p-[5px] rounded">Pending</button>
                </td>
              </tr>
              <tr>
                <td className="p-[20px] lg:font-bold">Kartik S.</td>
                <td>23.05.2023</td>
                <td>$89.90</td>
                <td>
                  <button className="bg-[#C4F8E2] text-[#06A561] w-[80%] p-[5px] rounded">Paid</button>
                </td>
              </tr>
              <tr>
                <td className="p-[20px] lg:font-bold">Rakesh S.</td>
                <td>22.05.2023</td>
                <td>$144.94</td>
                <td>
                  <button className="bg-[#E6E9F4] text-[#5A607F] w-[80%] p-[5px] rounded">Pending</button>
                </td>
              </tr>
              <tr>
                <td className="p-[20px] lg:font-bold">Jimmy P.</td>
                <td>22.05.2023</td>
                <td>$70.52</td>
                <td>
                  <button className="bg-[#C4F8E2] text-[#06A561] w-[80%] p-[5px] rounded">Paid</button>
                </td>
              </tr>
              <tr>
                <td className="p-[20px] lg:font-bold">Anup S.</td>
                <td>22.05.2023</td>
                <td>$70.52</td>
                <td>
                  <button className="bg-[#C4F8E2] text-[#06A561] w-[80%] p-[5px] rounded">Paid</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

 
        <div className="w-full lg:w-[45%] shadow border-gray-500 rounded p-[20px] overflow-x-auto">
          <p className="font-bold text-2xl mb-4">Top Products by Units Sold</p>
          <table className="w-full min-w-[500px] mt-[20px] text-center text-sm">
            <thead>
              <tr className="border-b-2 border-gray-300 text-gray-600">
                <th className="p-[10px]">Name</th>
                <th>Price</th>
                <th>Units</th>
              </tr>
            </thead>
            <tbody className="font-bold">
              <tr>
                <td className="p-[10px] font-medium flex gap-[20px] items-center lg:text-2xl">
                  <img src={img3} alt="" className="w-10 h-10 object-cover" />
                  <p>Men Grey Hoodie</p>
                </td>
                <td>$49.90</td>
                <td>204</td>
              </tr>
              <tr>
                <td className="p-[10px] font-medium flex gap-[20px] items-center lg:text-2xl">
                  <img src={img3} alt="" className="w-10 h-10 object-cover" />
                  <p>Women Striped T-Shirt</p>
                </td>
                <td>$34.90</td>
                <td>155</td>
              </tr>
              <tr>
                <td className="p-[10px] font-medium flex gap-[20px] items-center lg:text-2xl">
                  <img src={img3} alt="" className="w-10 h-10 object-cover" />
                  <p>Wome White T-Shirt</p>
                </td>
                <td>$40.90</td>
                <td>120</td>
              </tr>
              <tr>
                <td className="p-[10px] font-medium flex gap-[20px] items-center lg:text-2xl">
                  <img src={img3} alt="" className="w-10 h-10 object-cover" />
                  <p>Men White T-Shirt</p>
                </td>
                <td>$49.90</td>
                <td>204</td>
              </tr>
              <tr>
                <td className="p-[10px] font-medium flex gap-[20px] items-center lg:text-2xl">
                  <img src={img3} alt="" className="w-10 h-10 object-cover" />
                  <p>Women Red T-Shirt</p>
                </td>
                <td>$34.90</td>
                <td>155</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default Home