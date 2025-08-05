import React from 'react'

import { LineChart } from '@mui/x-charts/LineChart';

const Reiting = () => {
    return (
        <div className='mt-[100px]'>
            <LineChart
                xAxis={[{ data: [1, 2, 3, 5, 8, 10,12,14] }]}
                series={[
                    {
                        data: [2, 5.5, 2, 8.5, 1.5, 10,1,15],
                    },
                ]}
                height={300}
            />
        </div>
    )
}

export default Reiting