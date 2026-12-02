import { useEffect, useState } from 'react';
import type { ActivityStats } from '../../types';
import { getActivityStats } from '../../services/dashboardService';
import { Marker, MarkerContent } from "../ui/marker"

import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "../ui/item"
import { Button } from '@base-ui/react';
import { Badge } from '../ui/badge';

export default function RecentActivityCard() {
    const [stats, setStats] = useState<ActivityStats[]>([]);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        getActivityStats().then((data) => {
            setStats(data);
        }).catch(console.error);
    }, []);

    if (!stats) return <p>Loading...</p>;

    return (
        // 1. Added flex-col, justify-between, and overflow-hidden
        <div className='bg-[#E5B85C] text-[#161111] p-4 rounded-xs h-full flex flex-col gap-1 overflow-y-auto'>
            <h1 className='font-bold mb-2'>Today's Activities</h1>

            {stats.map((stat) => (
                <div key={stat.problem} className='mb-2'>
                    <Item className='shadow-sm truncate px-2 py-1 rounded-xl bg-[#efe6dd]'>
                        <ItemContent>
                            <ItemTitle className='font-semibold'>{stat.problem}</ItemTitle>
                            
                        </ItemContent>
                        <ItemActions>
                            <Badge className='bg-[#9a0002] truncate'>{stat.reported_by}</Badge>
                        </ItemActions>
                    </Item>
                </div>
            ))}

            <Marker variant="separator">
                <MarkerContent className='text-xs'>
                    Go to <strong className='text-[#9a0002]/80'>Activity Log</strong> for more
                </MarkerContent>
            </Marker>

            {stats.length === 0 && (
                <div className='w-full text-center h-full'>
                    No Activities for Today!
                </div>
            )}

        </div>
    );
}