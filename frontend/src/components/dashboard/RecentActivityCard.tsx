import { useEffect, useState } from 'react';
import type { ActivityStats } from '../../types';
import { getActivityStats } from '../../services/dashboardService';
import { Marker, MarkerContent } from "../ui/marker"

import {
    Item,
    ItemActions,
    ItemContent,
    ItemTitle,
} from "../ui/item"
import { Badge } from '../ui/badge';
import { CircleCheck } from 'lucide-react';

export default function RecentActivityCard() {
    const [stats, setStats] = useState<ActivityStats[]>([]);

    useEffect(() => {
        getActivityStats().then((data) => {
            setStats(data);
        }).catch(console.error);
    }, []);

    if (!stats) return <p>Loading...</p>;

    return (
        // 1. Added flex-col, justify-between, and overflow-hidden
        <div className='bg-[#161111] text-[#efe6dd] p-4 rounded-xs h-full flex flex-col gap-1 overflow-y-auto'>
            <h1 className='font-bold mb-2 underline'>Today's Activities</h1>

            {stats.map((stat) => (
                <div key={stat.problem} className='mb-2'>
                    <Item className='shadow-sm truncate px-2 py-1 rounded-xl bg-[#181818]'>
                        <ItemContent className='flex flex-row gap-1 truncate items-center text-[#efe6dd]'>
                            <CircleCheck className="shrink-0 w-4 h-4"/>
                            <ItemTitle className='font-semibold text-sm'>{stat.problem}</ItemTitle>
                        </ItemContent>
                        <ItemActions>
                            <Badge variant='destructive' className='not-only:truncate'>{stat.reported_by}</Badge>
                        </ItemActions>
                    </Item>
                </div>
            ))}

            <Marker variant="separator">
                <MarkerContent className='text-xs'>
                    Go to <strong>Activity Log</strong> for more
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