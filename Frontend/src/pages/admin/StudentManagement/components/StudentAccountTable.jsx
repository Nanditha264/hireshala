import React, { useState, useMemo, useEffect } from "react";
import {
    Search,
    SlidersHorizontal,
    ChevronDown,
} from "lucide-react";

import { MOCK_STUDENTS_DATA } from "../data/studentMockData";
import CommonPagination from "../../../../components/admin/common/CommonPagination";

const StudentAccountTable = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const filteredStudents = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return MOCK_STUDENTS_DATA;

        return MOCK_STUDENTS_DATA.filter((item) => {
            return (
                item.name.toLowerCase().includes(query) ||
                item.email.toLowerCase().includes(query) ||
                item.uniqueId.toLowerCase().includes(query) ||
                item.course.toLowerCase().includes(query) ||
                item.college.toLowerCase().includes(query) ||
                item.collegeState.toLowerCase().includes(query) ||
                item.contact.includes(query)
            );
        });
    }, [searchQuery]);

    // Dynamic Pagination calculations
    const totalEntries = filteredStudents.length;
    const totalPages = Math.max(1, Math.ceil(totalEntries / rowsPerPage));

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, rowsPerPage]);

    const startIndex = (currentPage - 1) * rowsPerPage;
    const paginatedStudents = useMemo(() => {
        return filteredStudents.slice(startIndex, startIndex + rowsPerPage);
    }, [filteredStudents, startIndex, rowsPerPage]);

    return (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden font-['Inter']">
            {/* Card Header: Search & Filter Toolbar */}
            <div className="p-4 sm:p-5 border-b border-slate-200/80 flex flex-col sm:flex-row items-center gap-3">
                {/* Search Input Box (Extends across all remaining space) */}
                <div className="relative flex-1 w-full">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by student name, course, job title, status..."
                        className="w-full h-[42px] bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/15 transition-all"
                    />
                </div>

                {/* Filter Button (Pinned strictly on the right edge) */}
                <button
                    type="button"
                    className="w-full sm:w-auto shrink-0 h-[42px] bg-white border border-slate-200 text-slate-700 font-medium text-xs sm:text-sm px-4 rounded-xl inline-flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
                    <span>Filter</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>
            </div>

            {/* Student Accounts Table */}
            <div className="overflow-x-auto scrollbar-none">
                <table className="w-full text-left border-collapse min-w-[940px] lg:min-w-full table-auto">
                    <thead>
                        <tr className="border-b border-gray-100 bg-gray-50 text-[14px] sm:text-[10.5px] font-semibold uppercase tracking-wide text-gray-600 leading-snug">
                            <th className="py-3 px-2 w-10 text-center">S.NO</th>
                            <th className="py-3 px-2 sm:px-3">STUDENT NAME & EMAIL</th>
                            <th className="py-3 px-2">UNIQUE ID</th>
                            <th className="py-3 px-2">GENDER</th>
                            <th className="py-3 px-2">CONTACT</th>
                            <th className="py-3 px-2">10TH</th>
                            <th className="py-3 px-2">12TH/DIPLOMA</th>
                            <th className="py-3 px-2">BIRTHPLACE</th>
                            <th className="py-3 px-2">
                                COURSE &<br />COLLEGE
                            </th>
                            <th className="py-3 px-2 text-center">CGPA</th>
                            <th className="py-3 px-2 sm:pr-3">
                                COLLEGE<br />STATE
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[11px] sm:text-xs">
                        {paginatedStudents.length > 0 ? (
                            paginatedStudents.map((item, index) => (
                                <tr
                                    key={item.id}
                                    
                                >
                                    <td className="py-3 px-2 text-center font-medium text-slate-400">
                                        {startIndex + index + 1}
                                    </td>
                                    <td className="py-3 px-2 sm:px-3">
                                        <p className="font-bold text-slate-900 text-md">
                                            {item.name}
                                        </p>
                                        <p className="text-[11px] text-slate-400 font-normal mt-0.5">
                                            {item.email}
                                        </p>
                                    </td>
                                    <td className="py-3 px-2 font-semibold text-slate-600 uppercase text-[12px]">
                                        {item.uniqueId}
                                    </td>
                                    <td className="py-3 px-2 font-semibold text-slate-600">
                                        {item.gender}
                                    </td>
                                    <td className="py-3 px-2 font-semibold text-slate-700 whitespace-nowrap">
                                        {item.contact}
                                    </td>
                                    <td className="py-3 px-2 font-semibold text-slate-600 whitespace-nowrap">
                                        {item.tenthScore}
                                    </td>
                                    <td className="py-3 px-2 font-semibold text-slate-600 whitespace-nowrap">
                                        {item.twelfthScore}
                                    </td>
                                    <td className="py-3 px-2 font-semibold text-slate-600">
                                        {item.birthplace}
                                    </td>
                                    <td className="py-3 px-2">
                                        <p className="font-bold text-slate-800 text-xs">
                                            {item.course}
                                        </p>
                                        <p className="text-[10.5px] text-slate-400 font-normal mt-0.5">
                                            {item.college}
                                        </p>
                                    </td>
                                    <td className="py-3 px-2 text-center font-bold text-slate-800">
                                        {item.cgpa}
                                    </td>
                                    <td className="py-3 px-2 sm:pr-3 font-semibold text-slate-700 whitespace-nowrap">
                                        {item.collegeState}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={11} className="py-8 text-center text-slate-400">
                                    No student records found matching your search.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Shared Common Pagination */}
            <CommonPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalEntries}
                rowsPerPage={rowsPerPage}
                onPageChange={(page) => setCurrentPage(page)}
                onRowsPerPageChange={(size) => setRowsPerPage(size)}
            />
        </div>
    );
};

export default StudentAccountTable;