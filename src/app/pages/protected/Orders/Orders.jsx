import React from 'react'

const Orders = () => {
  return (
    <div>
      <div class="lg:p-6 p-2">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-2xl font-bold text-gray-800">Orders</h2>
          <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm">
            + Add order
          </button>
        </div>

        <div className='flex justify-between items-center  my-[20px]'>
        <div class="flex items-center  mb-4 w-[50%] gap-2">
          <input
            type="text"
            placeholder="Search..."
            class="border border-gray-300 rounded px-3 py-2 w-[75%] text-sm"
          />
          <select class="border border-gray-300 rounded px-3 py-2 text-sm">
            <option>Newest</option>
          </select>
        </div>
        <div className='flex gap-2 text-blue-600'>
          <button className='border hover:bg-blue-600 hover:text-white px-3 py-2 rounded'>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
            </svg>

          </button>
          <button  className='border hover:bg-red-600 hover:text-white px-3 py-2 rounded'>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
            </svg>

          </button>
        </div>
        </div>


        <div class="overflow-auto rounded-lg shadow lg:w-full    border-gray-500  overflow-x-auto">
          <table class="w-full min-w-[900px] text-sm text-left">
            <thead class="bg-gray-100 text-gray-700 uppercase text-xs">
              <tr>
                <th class="p-3"><input type="checkbox" /> Order</th>
                <th class="p-3">Date</th>
                <th class="p-3">Customer</th>
                <th class="p-3">Payment status</th>
                <th class="p-3">Order status</th>
                <th class="p-3">Total</th>
              </tr>
            </thead>
            <tbody class="divide-y">

           
              <tr class="bg-white hover:bg-gray-50">
                <td class="p-5 font-medium text-gray-900"><input type="checkbox" />  #125128</td>
                <td class="p-3">May 5, 4:20 PM</td>
                <td class="p-3">Tom Anderson</td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">Paid</span>
                </td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-orange-100 text-orange-700">Ready</span>
                </td>
                <td class="p-3">$49.90</td>

              </tr>

           
              <tr class="bg-white hover:bg-gray-50">
                <td class="p-5 font-medium text-gray-900"><input type="checkbox" />  #12526C</td>
                <td class="p-5">May 5, 4:15 PM</td>
                <td class="p-5">Jayden Walker</td>
                <td class="p-5">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">Paid</span>
                </td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-orange-100 text-orange-700">Ready</span>
                </td>
                <td class="p-3">$39.35</td>

              </tr>

              
              <tr class="bg-white hover:bg-gray-50">
                <td class="p-5 font-medium text-gray-900"><input type="checkbox" />  #12532A</td>
                <td class="p-3">May 5, 4:15 PM</td>
                <td class="p-3">Inez Kim</td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">Paid</span>
                </td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-orange-100 text-orange-700">Ready</span>
                </td>
                <td class="p-3">$5.11</td>

              </tr>

             
              <tr class="bg-white hover:bg-gray-50">
                <td class="p-5 font-medium text-gray-900"><input type="checkbox" />  #12534D</td>
                <td class="p-5">May 5, 4:14 PM</td>
                <td class="p-5">Francisco Henry</td>
                <td class="p-5">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">Paid</span>
                </td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-orange-100 text-orange-700">Ready</span>
                </td>
                <td class="p-3">$33.36</td>

              </tr>

             
              <tr class="bg-white hover:bg-gray-50">
                <td class="p-5 font-medium text-gray-900"><input type="checkbox" />  #12532C</td>
                <td class="p-3">May 5, 4:13 PM</td>
                <td class="p-3">Violet Philips</td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">Paid</span>
                </td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-700">Shipped</span>
                </td>
                <td class="p-3">$23.10</td>

              </tr>

              <tr class="bg-white hover:bg-gray-50">
                <td class="p-5 font-medium text-gray-900"><input type="checkbox" />  #12532D</td>
                <td class="p-3">May 5, 4:12 PM</td>
                <td class="p-3">Rosetta Becker</td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">Paid</span>
                </td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-gray-300 text-gray-800">Shipped</span>
                </td>
                <td class="p-3">$87.44</td>

              </tr>

              
              <tr class="bg-white hover:bg-gray-50">
                <td class="p-5 font-medium text-gray-900"><input type="checkbox" />  #12538A</td>
                <td class="p-3">May 5, 4:11 PM</td>
                <td class="p-3">Dean Love</td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">Paid</span>
                </td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-orange-100 text-orange-700">Ready</span>
                </td>
                <td class="p-3">$20.97</td>

              </tr>

            
              <tr class="bg-white hover:bg-gray-50">
                <td class="p-5 font-medium text-gray-900"><input type="checkbox" />  #12534D</td>
                <td class="p-3">May 5, 4:04 PM</td>
                <td class="p-3">Miguel Harris</td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-700">Pending</span>
                </td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-orange-100 text-orange-700">Ready</span>
                </td>
                <td class="p-3">$10.54</td>

              </tr>

            
              <tr class="bg-white hover:bg-gray-50">
                <td class="p-5 font-medium text-gray-900"><input type="checkbox" />  #12532C</td>
                <td class="p-3">May 5, 4:03 PM</td>
                <td class="p-3">Angel Conner</td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-700">Pending</span>
                </td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-orange-100 text-orange-700">Ready</span>
                </td>
                <td class="p-3">$53.63</td>

              </tr>

              
              <tr class="bg-white hover:bg-gray-50">
                <td class="p-5 font-medium text-gray-900"><input type="checkbox" />  #12532A</td>
                <td class="p-3">May 5, 4:03 PM</td>
                <td class="p-3">Rosalie Singleton</td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-700">Pending</span>
                </td>
                <td class="p-3">
                  <span class="px-2 py-1 rounded text-xs font-semibold bg-indigo-100 text-indigo-700">Received</span>
                </td>
                <td class="p-3">$91.53</td>

              </tr>

            </tbody>
          </table>
        </div>


        <div class="flex justify-center lg:justify-between items-center mt-4 text-sm text-gray-600">
          <div class="flex items-center gap-1">
            <button class="px-2 py-1 rounded hover:bg-gray-200">←</button>
            <button class="px-3 py-1 rounded hover:bg-gray-200">1</button>
            <button class="px-3 py-1 rounded bg-blue-100 text-blue-700 font-medium">2</button>
            <button class="px-3 py-1 rounded hover:bg-gray-200">3</button>
            <button class="px-3 py-1 rounded hover:bg-gray-200">4</button>
            <span class="px-2">…</span>
            <button class="px-3 py-1 rounded hover:bg-gray-200">24</button>
            <button class="px-2 py-1 rounded hover:bg-gray-200">→</button>
          </div>
          <span className='lg:block hidden'>274 Results</span>
        </div>

      </div>

    </div >
  )
}

export default Orders