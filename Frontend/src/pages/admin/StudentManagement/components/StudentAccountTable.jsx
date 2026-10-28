import React, { useState, useMemo, useEffect } from "react";
import {
    Search,
    SlidersHorizontal,
    ChevronDown,
} from "lucide-react";

import { MOCK_STUDENTS_DATA } from "../data/studentMockData";
import CommonPagination from "../../../../components/admin/common/CommonPagination";
import AdminSearchBar from "../../../../components/admin/common/AdminSearchBar";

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
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
            {/* Card Header: Search & Filter Toolbar */}
            <div className="p-4 sm:p-5 border-b border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                {/* Search Input Box */}
                <AdminSearchBar
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onClear={() => setSearchQuery("")}
                    placeholder="Search by student name, course, job title, status..."
                />

                {/* Filter Button */}
                <button
                    type="button"
                    className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 font-medium text-xs sm:text-sm px-4 py-2.5 rounded-xl inline-flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer"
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
                        <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider select-none">
                            <th className="py-3 px-3 w-10 text-center font-medium">S.No</th>
                            <th className="py-3 px-3 font-medium">STUDENT NAME & EMAIL</th>
                            <th className="py-3 px-3 font-medium">UNIQUE ID</th>
                            <th className="py-3 px-3 font-medium">GENDER</th>
                            <th className="py-3 px-3 font-medium">CONTACT</th>
                            <th className="py-3 px-3 font-medium">10TH</th>
                            <th className="py-3 px-3 font-medium">12TH/DIPLOMA</th>
                            <th className="py-3 px-3 font-medium">BIRTHPLACE</th>
                            <th className="py-3 px-3 font-medium">
                                COURSE &<br />COLLEGE
                            </th>
                            <th className="py-3 px-3 text-center font-medium">CGPA</th>
                            <th className="py-3 px-3 font-medium">
                                COLLEGE<br />STATE
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[11px] text-slate-600">
                        {paginatedStudents.length > 0 ? (
                            paginatedStudents.map((item, index) => (
                                <tr
                                    key={item.id}
                                    className="group hover:bg-blue-50/30 transition-colors border-b border-slate-100 text-[11px] font-normal text-slate-600"
                                >
                                    <td className="px-3 py-2.5 text-center font-normal text-slate-400 whitespace-nowrap">
                                        {startIndex + index + 1}
                                    </td>
                                    <td className="px-3 py-2.5 whitespace-nowrap">
                                        <p className="font-normal text-slate-700">
                                            {item.name}
                                        </p>
                                        <p className="text-[10px] text-slate-400 font-normal">
                                            {item.email}
                                        </p>
                                    </td>
                                    <td className="px-3 py-2.5 font-normal text-blue-600 uppercase whitespace-nowrap">
                                        {item.uniqueId}
                                    </td>
                                    <td className="px-3 py-2.5 font-normal text-slate-500 whitespace-nowrap">
                                        {item.gender}
                                    </td>
                                    <td className="px-3 py-2.5 font-normal text-slate-500 whitespace-nowrap">
                                        {item.contact}
                                    </td>
                                    <td className="px-3 py-2.5 font-normal text-slate-600 whitespace-nowrap">
                                        {item.tenthScore}
                                    </td>
                                    <td className="px-3 py-2.5 font-normal text-slate-600 whitespace-nowrap">
                                        {item.twelfthScore}
                                    </td>
                                    <td className="px-3 py-2.5 font-normal text-slate-500 whitespace-nowrap">
                                        {item.birthplace}
                                    </td>
                                    <td className="px-3 py-2.5 whitespace-nowrap">
                                        <p className="font-normal text-slate-700">
                                            {item.course}
                                        </p>
                                        <p className="text-[10px] text-slate-400 font-normal">
                                            {item.college}
                                        </p>
                                    </td>
                                    <td className="px-3 py-2.5 text-center font-normal text-slate-700 whitespace-nowrap">
                                        {item.cgpa}
                                    </td>
                                    <td className="px-3 py-2.5 font-normal text-slate-500 whitespace-nowrap">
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
