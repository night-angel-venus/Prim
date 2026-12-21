import { useEffect, useState } from "react";
import type { Report } from "../types";
import { getReports, createReport, updateReport } from "../services/reportService";
import ReportModal from "../components/ReportModal";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { Calendar } from "../components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { ArrowBigLeft, ArrowBigRight } from "lucide-react";
import { Plus } from "lucide-react";

function ReportsPage() {
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [reportedByFilter, setReportedByFilter] = useState('');
    const [problemFilter, setProblemFilter] = useState('');
    const [solutionFilter, setSolutionFilter] = useState('');
    const [dateFilter, setDateFilter] = useState<Date | undefined>(undefined);

    const [debouncedReportedBy, setDebouncedReportedBy] = useState('');
    const [debouncedProblem, setDebouncedProblem] = useState('');
    const [debouncedSolution, setDebouncedSolution] = useState('');
    const [debouncedDate, setDebouncedDate] = useState('');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingData, setEditingData] = useState<Report | null>(null);
    const [page, setPage] = useState(1);

    const loadData = async () => {
        setLoading(true);
        try {
            const data = await getReports(debouncedReportedBy, debouncedProblem, debouncedSolution, debouncedDate, page);
            setReports(data);
            setError('');
        } catch (err) {
            setError('Failed to fetch reports.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedReportedBy(reportedByFilter);
            setDebouncedProblem(problemFilter);
            setDebouncedSolution(solutionFilter);
            setDebouncedDate(dateFilter ? format(dateFilter, "yyyy-MM-dd") : '');
        }, 500);
        return () => clearTimeout(timer);
    }, [reportedByFilter, problemFilter, solutionFilter, dateFilter]);

    useEffect(() => {
        setPage(1);
    }, [debouncedReportedBy, debouncedProblem, debouncedSolution, debouncedDate]);

    useEffect(() => { loadData(); }, [debouncedReportedBy, debouncedProblem, debouncedSolution, debouncedDate, page]);

    const handleOpenAdd = () => { setEditingId(null); setEditingData(null); setIsModalOpen(true); };
    const handleOpenEdit = (report: Report) => { setEditingId(report.id); setEditingData(report); setIsModalOpen(true); };

    const handleModalSubmit = async (payload: any) => {
        try {
            if (editingId) await updateReport(editingId, payload);
            else await createReport(payload);
            setIsModalOpen(false);
            loadData();
        } catch (err) { alert("Action failed."); }
    };




    if (loading && reports.length === 0) return <p>Loading Reports...</p>;

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] w-full overflow-hidden">

            <h1 className="font-bold text-2xl shrink-0 mb-4">Activity Log</h1>

            <div className="flex flex-row gap-4 flex-1 min-h-0 w-full">

                {/* LEFT SIDE: Wrapper for list and pagination */}
                <div className="flex-1 min-w-0 flex flex-col h-full">

                    {/* Scrollable List */}
                    <div className="flex-1 overflow-y-auto pb-4 flex flex-col gap-4 pr-2">
                        {reports.map((r) => (
                            <div key={r.id} className="flex flex-col rounded-sm p-4 gap-4
                                border border-white/60 bg-[#efe6dd]/30 backdrop-blur-md 
                                shadow-[inset_0_4px_12px_rgba(0,0,0,0.15),inset_0_2px_4px_rgba(0,0,0,0.1)] shrink-0">

                                <div className="flex justify-between items-start">
                                    <div className="flex flex-row justify-between w-full">
                                        <h3 className="text-lg font-semibold bg-[#9a0002] text-[#efe6dd] rounded-sm px-2 py-1">{r.problem}</h3>
                                        <h1 className="text-lg font-bold">
                                            {new Date(r.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                        </h1>
                                    </div>
                                </div>
                                <div>
                                    <p className="font-semibold px-2 text-lg">{r.reported_by}</p>
                                </div>
                                <div className="flex flex-col gap-4 px-2 text-sm mt-2">
                                    <div>
                                        <span className="font-semibold block mb-1">Description:</span>
                                        <p className="text-gray-700 whitespace-pre-wrap break-words">{r.description}</p>
                                    </div>
                                    <div>
                                        <span className="font-semibold block mb-1">Solution/Action:</span>
                                        <p className="text-gray-700 whitespace-pre-wrap break-words">{r.solution}</p>
                                    </div>

                                    {r.media && r.media.length > 0 && (
                                        <div className="px-2">
                                            {
                                                r.media.map((b64, index) => (
                                                    <img
                                                    key={index}
                                                    src={b64}
                                                    alt="Report Media"
                                                    className="max-h-64 rounded-sm border border-gray-300 object-contain"
                                                    />
                                                ))
                                            }
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-between text-sm mt-2 pt-2 border-t border-gray-300/50">
                                    <div className="flex flex-row items-center gap-2">
                                        <h1 className="text-md font-semibold">Activity ID: </h1>
                                        <h3 className="text-md font-semibold bg-[#161111] text-[#efe6dd] px-2 py-0.5">BEA-{r.id}</h3>
                                    </div>
                                    <Button
                                        onClick={() => handleOpenEdit(r)}
                                        className=" h-7 text-xs cursor-pointer bg-[#9a0002] hover:bg-[#9a0002]/80 text-white"
                                    >
                                        Edit
                                    </Button>
                                </div>
                            </div>
                        ))}

                        {reports.length === 0 && (
                            <div className="flex items-center justify-center h-full text-gray-500">
                                You have no activities!
                            </div>
                        )}
                    </div>

                    {/* Pagination Footer (Pinned to bottom) */}
                    <div className="shrink-0 flex flex-row justify-between items-center bg-[#efe6dd] p-2 mt-2 rounded-sm shadow-sm">
                        <Button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="cursor-pointer bg-[#9a0002] hover:bg-[#9a0002]/30"
                        >
                            <ArrowBigLeft />
                        </Button>

                        <p className="font-semibold">Page {page}</p>

                        <Button
                            onClick={() => setPage(p => p + 1)}
                            disabled={reports.length < 5}
                            className="cursor-pointer bg-[#9a0002] hover:bg-[#9a0002]/30"
                        >
                            <ArrowBigRight />
                        </Button>
                    </div>
                </div>

                {/* RIGHT SIDE: Narrow Sidebar */}
                <div className="w-[220px] shrink-0 h-full">
                    <div className="bg-[#9a0002] text-white p-3 rounded-md h-full flex flex-col shadow-xl border border-white/20">

                        <div className="flex flex-row items-center gap-2 mb-4 pb-3 border-b border-white/20">
                            <Button
                                onClick={handleOpenAdd}
                                className="bg-[#e5b85c] hover:bg-[#e5b85c]/80 text-[#161111] font-bold cursor-pointer py-1 flex gap-2 w-full px-2 h-7"
                            >
                                <Plus /> <p>New</p>
                            </Button>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h2 className="text-md font-bold">Filters</h2>
                            {/* Date Picker */}
                            <div className="flex flex-col gap-1">
                                <label className="text-[11px] font-semibold">Date</label>
                                <Popover>
                                    <PopoverTrigger>
                                        <Button variant="outline" className="bg-white/10 text-white border-white/20 justify-start h-7 text-xs px-2 w-full font-normal hover:bg-white focus:bg-white focus:text-black">
                                            <CalendarIcon className="mr-1 h-3 w-3" />
                                            {dateFilter ? format(dateFilter, "PPP") : <span>Pick a date</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={dateFilter}
                                            onSelect={setDateFilter}
                                        />
                                        {dateFilter && (
                                            <div className="p-2 border-t">
                                                <Button
                                                    variant="ghost"
                                                    className="w-full h-8 text-xs cursor-pointer text-black"
                                                    onClick={() => setDateFilter(undefined)}
                                                >
                                                    Clear Date
                                                </Button>
                                            </div>
                                        )}
                                    </PopoverContent>
                                </Popover>
                            </div>

                            {/* Problem Filter */}
                            <div className="flex flex-col gap-1">
                                <label className="text-[11px] font-semibold">Problem</label>
                                <Input
                                    type="text"
                                    value={problemFilter}
                                    onChange={(e) => setProblemFilter(e.target.value)}
                                    className="bg-white/10 text-white border-white/20 placeholder:text-white/50 focus:bg-white focus:text-black transition-colors h-7 text-xs px-2"
                                />
                            </div>

                            {/* Solution Filter */}
                            <div className="flex flex-col gap-1">
                                <label className="text-[11px] font-semibold">Solution</label>
                                <Input
                                    type="text"
                                    value={solutionFilter}
                                    onChange={(e) => setSolutionFilter(e.target.value)}
                                    className="bg-white/10 text-white border-white/20 placeholder:text-white/50 focus:bg-white focus:text-black transition-colors h-7 text-xs px-2"
                                />
                            </div>

                            {/* Reported By Filter */}
                            <div className="flex flex-col gap-1">
                                <label className="text-[11px] font-semibold">Reported By</label>
                                <Input
                                    type="text"
                                    value={reportedByFilter}
                                    onChange={(e) => setReportedByFilter(e.target.value)}
                                    className="bg-white/10 text-white border-white/20 placeholder:text-white/50 focus:bg-white focus:text-black transition-colors h-7 text-xs px-2"
                                />
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            {error && <p className="text-red-500 mt-2 shrink-0">{error}</p>}

            <ReportModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleModalSubmit} initialData={editingData} />
        </div>
    );
}

export default ReportsPage;