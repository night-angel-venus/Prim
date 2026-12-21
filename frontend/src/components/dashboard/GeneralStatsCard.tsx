import { useEffect, useState } from 'react';
import type { ReportsStats } from '../../types';
import { getReportsStats } from '../../services/dashboardService';

export default function GeneralStatsCard() {
    const [stats, setStats] = useState<ReportsStats | null>(null);

    useEffect(() => {
        getReportsStats().then(setStats).catch(console.error);
    }, []);


    

    if (!stats) return <p>Loading General Stats...</p>;

    return (
        <div className='grid grid-cols-4 gap-2 h-full min-h-[120px]'>
            
            <div className='p-4 border-r-4 border-[#9a0002]'>
                <h1 className='text-2xl font-bold'>December Summary</h1>
            </div>

            <div className='h-35 p-4 bg-[#161111] text-[#efe6dd]'>
                <h1 className='font-bold text-lg'>Tasks/Reports</h1>

                <p className='text-[70px] font-bold'>{stats.count_reports}</p>
            </div>

            <div className='h-35 p-4 bg-[#00439A] text-[#efe6dd]'>

                <h1 className='font-bold text-lg'>Purchases</h1>
                <p className='text-[70px] font-bold'>{stats.count_purchases}</p>
            </div>

            <div className='h-35 p-4 bg-[#9A0002] text-[#efe6dd]'>
                <h1 className='font-bold text-lg'>Deadlines</h1>
                <p className='text-[70px] font-bold'>{stats.pending}</p>
            </div>
        </div>
    );
}