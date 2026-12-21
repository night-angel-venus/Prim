import { useEffect, useState } from 'react';
// 1. Import LineChart and Line
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { getPurchasesChart, getActivitiesChart } from '../../services/dashboardService';

export default function MonthlyChartsCard() {
    const [purchasesData, setPurchasesData] = useState<any[]>([]);
    const [activitiesData, setActivitiesData] = useState<any[]>([]);

    useEffect(() => {
        getPurchasesChart().then(data => {
            setPurchasesData(Object.entries(data).map(([name, count]) => ({ name, count })));
        });
        getActivitiesChart().then(data => {
            setActivitiesData(Object.entries(data).map(([name, count]) => ({ name, count })));
        });
    }, []);

    return (
        <div className="text-[#efe6dd] rounded-xs h-full flex flex-col overflow-hidden">
            
            <div className="flex-1 grid grid-cols-2 gap-2 min-h-0">

                <div className="bg-[#161111] rounded-xs border px-2 border-white/10 flex flex-col min-h-0">
                    <h3 className="text-lg font-bold text-left text-[#efe6dd] shrink-0">Activities</h3>
                    <div className="flex-1 min-h-0 w-full relative mt-1">
                        <ResponsiveContainer width="100%" height="100%">
                            {/* 2. Changed BarChart to LineChart */}
                            <LineChart data={activitiesData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                                <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#efe6dd' }} interval={1} />
                                <YAxis allowDecimals={false} tick={{ fontSize: 9, fill: '#efe6dd' }} />
                                <Tooltip 
                                    /* Changed cursor to a line so it matches the line chart style */
                                    cursor={{ stroke: '#efe6dd', strokeWidth: 1, strokeOpacity: 0.3 }} 
                                    contentStyle={{ backgroundColor: '#333', border: 'none', fontSize: '12px' }}  
                                />
                                {/* 3. Changed Bar to Line */}
                                <Line 
                                    type="monotone" 
                                    dataKey="count" 
                                    stroke="#efe6dd" 
                                    strokeWidth={2} 
                                    dot={{ r: 2, fill: '#efe6dd' }} 
                                    activeDot={{ r: 4 }} 
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                
                <div className="bg-[#00439A] rounded-xs border border-white/10 flex flex-col min-h-0">
                    <h3 className="text-lg font-bold text-left px-2 text-[#efe6dd] shrink-0">Purchases</h3>
                    <div className="flex-1 min-h-0 w-full relative mt-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={purchasesData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                                <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#efe6dd' }} interval={1} />
                                <YAxis allowDecimals={false} tick={{ fontSize: 9, fill: '#efe6dd' }} />
                                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.1)' }} contentStyle={{ backgroundColor: '#333', border: 'none', fontSize: '12px' }} itemStyle={{color:'#efe6dd'}}/>
                                <Bar dataKey="count" fill="#efe6dd" radius={[1, 1, 0, 0]} barSize={12} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                

            </div>
        </div>
    );
}