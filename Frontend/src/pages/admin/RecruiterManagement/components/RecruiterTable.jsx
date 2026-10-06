import {
    useMemo,
    useState,
    useCallback,
    useEffect,
  } from "react";
  
  import {
    Search,
    CalendarDays,
    Download,
    RotateCcw,
  } from "lucide-react";
  
  import recruiterData from "./recruiterData";
  import CommonPagination from "../../../../components/admin/common/CommonPagination";
  import StatusDropdown from "../../../../components/admin/common/StatusDropdown";
  import StatusFilterDropdown from "../../../../components/admin/common/StatusFilterDropdown";
  import EnquiryDetailsModal from "./EnquiryDetailsModal";
  import ViewButton from "../../../../components/admin/common/ViewButton";
  
  const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
  
  const RecruiterTable = ({
    recruiters = recruiterData,
    onExport,
  }) => {
    // =========================
    // STATE
    // =========================
  
    const [selectedRecruiter, setSelectedRecruiter] = useState(null);
  
    const [recruiterList, setRecruiterList] = useState(recruiters);
  
    const [search, setSearch] = useState("");
  
    const [status, setStatus] = useState("All");
  
    const [accountType, setAccountType] = useState("All");
  
    const [dateRange, setDateRange] = useState("");
  
    const [currentPage, setCurrentPage] = useState(1);
  
    const [openDropdown, setOpenDropdown] = useState(null);
  
    const [rowsPerPage, setRowsPerPage] = useState(
      PAGE_SIZE_OPTIONS[0]
    );
  
    // =========================
    // SYNC DATA
    // =========================
  
    useEffect(() => {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRecruiterList(recruiters);
    }, [recruiters]);
  
    // =========================
    // DROPDOWN OPTIONS
    // =========================
  
    const statusOptions = [
      {
        label: "ALL",
        value: "All",
        color: "text-[#18253A]",
      },
      {
        label: "Pending",
        value: "Pending",
        color: "text-[#EA580C]",
      },
      {
        label: "Active",
        value: "Active",
        color: "text-[#16A34A]",
      },
      {
        label: "Hold",
        value: "Hold",
        color: "text-[#DC2626]",
      },
      {
        label: "Inactive",
        value: "Inactive",
        color: "text-[#DC2626]",
      },
    ];
  
    const accountTypeOptions = [
      {
        label: "ALL",
        value: "All",
        color: "font-semibold text-[#18253A]",
      },
      {
        label: "Corporate",
        value: "Corporate",
        color: "font-semibold text-[#1D4ED8]",
      },
      {
        label: "Individual",
        value: "Individual",
        color: "font-semibold text-[#1D4ED8]",
      },
    ];
  
    // =========================
    // FILTERED DATA
    // =========================
  
    const filteredRecruiters = useMemo(() => {
      const query = search.trim().toLowerCase();
  
      return recruiterList.filter((item) => {
        // =========================
        // SEARCH
        // =========================
  
        const matchesSearch =
          !query ||
          [
            item.recruiter,
            item.company,
            item.email,
            item.status,
            item.accountType,
            item.createdDate,
          ].some((value) =>
            String(value ?? "")
              .toLowerCase()
              .includes(query)
          );
  
        // =========================
        // STATUS
        // =========================
  
        const matchesStatus =
          status === "All" ||
          String(item.status ?? "").toLowerCase() ===
            status.toLowerCase();
  
        // =========================
        // ACCOUNT TYPE
        // =========================
  
        const matchesAccountType =
          accountType === "All" ||
          String(item.accountType ?? "").toLowerCase() ===
            accountType.toLowerCase();
  
        // =========================
        // DATE
        // =========================
  
        let matchesDate = true;
  
        if (dateRange) {
          const createdDate = item.createdDate
            ? new Date(`${item.createdDate}T00:00:00`)
            : null;
  
          const selectedDate = new Date(
            `${dateRange}T00:00:00`
          );
  
          matchesDate =
            createdDate &&
            !Number.isNaN(createdDate.getTime()) &&
            !Number.isNaN(selectedDate.getTime()) &&
            createdDate.getTime() === selectedDate.getTime();
        }
  
        return (
          matchesSearch &&
          matchesStatus &&
          matchesAccountType &&
          matchesDate
        );
      });
    }, [
      recruiterList,
      search,
      status,
      accountType,
      dateRange,
    ]);
  
    // =========================
    // PAGINATION
    // =========================
  
    const totalItems = filteredRecruiters.length;
  
    const totalPages = Math.max(
      1,
      Math.ceil(totalItems / rowsPerPage)
    );
  
    const safePage = Math.min(
      currentPage,
      totalPages
    );
  
    const startIndex =
      (safePage - 1) * rowsPerPage;
  
    const currentRecruiters = useMemo(() => {
      return filteredRecruiters.slice(
        startIndex,
        startIndex + rowsPerPage
      );
    }, [
      filteredRecruiters,
      startIndex,
      rowsPerPage,
    ]);
  
    // =========================
    // SEARCH
    // =========================
  
    const handleSearch = useCallback((value) => {
      setSearch(value);
      setCurrentPage(1);
    }, []);
  
    // =========================
    // STATUS
    // =========================
  
    const handleStatusFilterChange = useCallback(
      (value) => {
        setStatus(value);
        setCurrentPage(1);
      },
      []
    );
  
    // =========================
    // ACCOUNT TYPE
    // =========================
  
    const handleAccountTypeChange = useCallback(
      (value) => {
        setAccountType(value);
        setCurrentPage(1);
      },
      []
    );
  
    // =========================
    // DATE
    // =========================
  
    const handleDateChange = useCallback((date) => {
      setDateRange(date);
      setCurrentPage(1);
    }, []);
  
    // =========================
    // PAGE
    // =========================
  
    const handlePageChange = useCallback(
      (page) => {
        if (
          page < 1 ||
          page > totalPages
        ) {
          return;
        }
  
        setCurrentPage(page);
      },
      [totalPages]
    );
  
    // =========================
    // ROWS PER PAGE
    // =========================
  
    const handleRowsChange = useCallback((value) => {
      const newSize = Number(value);
  
      setRowsPerPage(newSize);
      setCurrentPage(1);
    }, []);
  
    // =========================
    // MODAL STATUS CHANGE
    // =========================
  
    const handleRecruiterStatusChange =
      useCallback(
        (newStatus, recruiter) => {
          if (
            !recruiter?.id ||
            !newStatus
          ) {
            return;
          }
  
          // Update table
          setRecruiterList((prev) =>
            prev.map((item) =>
              item.id === recruiter.id
                ? {
                    ...item,
                    status: newStatus,
                  }
                : item
            )
          );
  
          // Update modal
          setSelectedRecruiter((prev) =>
            prev?.id === recruiter.id
              ? {
                  ...prev,
                  status: newStatus,
                }
              : prev
          );
  
          setCurrentPage(1);
  
          // API call here
          // updateRecruiterStatus(
          //   recruiter.id,
          //   newStatus
          // );
        },
        []
      );
  
    // =========================
    // STATUS CLASS
    // =========================
  
    const getStatusClass = useCallback(
      (itemStatus) => {
        switch (
          itemStatus?.toLowerCase()
        ) {
          case "active":
            return "text-[#00A63C]";
  
          case "hold":
            return "text-[#FF1717]";
  
          case "pending":
            return "text-[#F59E0B]";
  
          case "inactive":
            return "text-[#F59E0B]";
  
          default:
            return "text-[#6B7280]";
        }
      },
      []
    );
  
    // =========================
    // RESET
    // =========================
  
    const handleClearFilters =
      useCallback(() => {
        setSearch("");
        setStatus("All");
        setAccountType("All");
        setDateRange("");
        setCurrentPage(1);
      }, []);
  
    // =========================
    // UI
    // =========================
  
    return (
      <div className="mt-4 w-full overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-[0_1px_3px_0px_#0000001A]">
  
        {/* ================= TOOLBAR ================= */}
  
        <div className="flex flex-col gap-3  p-3 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
  
          {/* SEARCH */}
  
          <div className="relative w-full lg:max-w-[487px]">
            <Search
              size={20}
              strokeWidth={1.8}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91A0B8]"
            />
  
            <input
              type="search"
              value={search}
              onChange={(e) =>
                handleSearch(e.target.value)
              }
              placeholder="Search Recruiters..."
              aria-label="Search recruiters"
              className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white pl-11 pr-4 font-inter text-[14px] text-[#344054] outline-none placeholder:text-[#9AA7BB] focus:border-[#2161E8] sm:text-[15px]"
            />
          </div>
  
          {/* FILTERS */}
  
          <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:flex-wrap lg:flex-nowrap">
  
            {/* ACCOUNT TYPE */}
  
            <StatusDropdown
              label="Account "
              options={accountTypeOptions}
              value={accountType}
              onChange={handleAccountTypeChange}
              width="lg:w-[145px]"
              isOpen={
                openDropdown ===
                "accountType"
              }
              onToggle={(open) =>
                setOpenDropdown(
                  open
                    ? "accountType"
                    : null
                )
              }
            />
  
            {/* STATUS */}
  
            <StatusFilterDropdown
              value={status}
              onChange={handleStatusFilterChange}
              options={statusOptions}
              allLabel="Status"
              containerClassName="w-full lg:w-[135px]"
              buttonClassName={(isOpen) =>
                `flex h-10 w-full items-center justify-between cursor-pointer rounded-[10px] border bg-white px-4 text-[14px] text-[#475467] outline-none transition ${
                  isOpen ? "border-[#2563EB]" : "border-[#DCE3ED]"
                }`
              }
              chevronClassName="text-[#64748B]"
            />
  
            {/* DATE */}
  
            <div className="relative w-full lg:w-[175px]">
              <input
                type="date"
                value={dateRange}
                onChange={(e) =>
                  handleDateChange(
                    e.target.value
                  )
                }
                onClick={(e) =>
                  e.currentTarget.showPicker?.()
                }
                className="h-10 w-full cursor-pointer rounded-xl border border-[#DCE3ED] bg-white px-4 pr-10 text-[14px] text-[#475467] outline-none transition hover:border-[#8DB4FF] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
              />
  
              <CalendarDays
                size={18}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
            </div>
  
            {/* RESET */}
  
            <button
              type="button"
              onClick={handleClearFilters}
              className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 font-inter text-[14px] text-[#374151] transition-all duration-200 hover:border-[#8DB4FF] hover:bg-[#F8FAFF] hover:text-[#1554D1] sm:px-4 sm:text-[15px]"
            >
              <RotateCcw
                size={18}
                strokeWidth={1.8}
              /> Reset
            </button>
  
            {/* EXPORT */}
  
            <button
              type="button"
              onClick={onExport}
              className="hidden h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 font-inter text-[14px] font-medium text-[#145BE7] transition-all duration-200 hover:border-blue-600 hover:shadow-[0_4px_10px_rgba(37,99,235,0.10)] sm:flex"
            >
              <Download
                size={18}
                strokeWidth={2}
              />
              Export
            </button>
          </div>
        </div>
  
        {/* ================= TABLE ================= */}
  
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1100px] border-collapse">
  
            {/* HEADER */}
  
            <thead>
              <tr className="h-[40px] border-b border-[#F3F4F6] bg-[#F8FAFC]">
  
                <th className="w-[65px] px-4 text-left font-inter text-[12px] font-semibold uppercase text-[#6A7282]">
                  S.NO
                </th>
  
                <th className="px-4 text-left font-inter text-[12px] font-semibold uppercase text-[#6A7282]">
                  RECRUITER
                </th>
  
                <th className="px-4 text-left font-inter text-[12px] font-semibold uppercase text-[#6A7282]">
                  COMPANY
                </th>
  
                <th className="px-4 text-left font-inter text-[12px] font-semibold uppercase text-[#6A7282]">
                  EMAIL
                </th>
  
                <th className="px-4 text-left font-inter text-[12px] font-semibold uppercase text-[#6A7282]">
                  STATUS
                </th>
  
                <th className="px-4 text-left font-inter text-[12px] font-semibold uppercase text-[#6A7282]">
                  ACCOUNT TYPE
                </th>
  
                <th className="px-4 text-left font-inter text-[12px] font-semibold uppercase text-[#6A7282]">
                  CREATED DATE
                </th>
  
                <th className="px-4 text-center font-inter text-[12px] font-semibold uppercase text-[#6A7282]">
                  ACTIONS
                </th>
              </tr>
            </thead>
  
            {/* BODY */}
  
            <tbody>
              {currentRecruiters.length > 0 ? (
                currentRecruiters.map(
                  (item, index) => (
                    <tr
                      key={item.id}
                      className="h-[60px] border-t border-[#EDF0F4] transition-colors"
                    >
                      <td className="px-4 font-semibold text-[14px] text-[#99A1AF]">
                        {startIndex + index + 1}
                      </td>
  
                      <td className="whitespace-nowrap px-4 font-semibold text-[14px] text-[#1E2939]">
                        {item.recruiter}
                      </td>
  
                      <td className="whitespace-nowrap px-4  text-[14px] text-[#4A5565]">
                        {item.company}
                      </td>
  
                      <td className="whitespace-nowrap px-4 text-[14px] text-[#4A5565]">
                        {item.email}
                      </td>
  
                      <td className="px-4">
                        <span
                          className={`font-semibold text-[14px] ${getStatusClass(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </td>
  
                      <td className="whitespace-nowrap px-4 font-semibold text-[14px] text-[#1D4ED8]">
                        {item.accountType}
                      </td>
  
                      <td className="whitespace-nowrap px-4 text-[14px] text-[#6B7280]">
                        {item.createdDate}
                      </td>
  
                      <td className="px-4 text-center">
                        <ViewButton
                          onClick={() =>
                            setSelectedRecruiter(
                              item
                            )
                          }
                        />
                      </td>
                    </tr>
                  )
                )
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="h-[150px] text-center font-inter text-[15px] text-[#7B879A]"
                  >
                    No recruiters found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
  
        {/* ================= PAGINATION ================= */}
  
        <CommonPagination
          currentPage={safePage}
          totalPages={totalPages}
          totalItems={totalItems}
          rowsPerPage={rowsPerPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsChange}
        />
  
        {/* ================= DETAILS MODAL ================= */}
  
        <EnquiryDetailsModal
          isOpen={Boolean(selectedRecruiter)}
          recruiter={selectedRecruiter}
          onClose={() =>
            setSelectedRecruiter(null)
          }
          onStatusChange={
            handleRecruiterStatusChange
          }
        />
      </div>
    );
  };
  
  export default RecruiterTable;