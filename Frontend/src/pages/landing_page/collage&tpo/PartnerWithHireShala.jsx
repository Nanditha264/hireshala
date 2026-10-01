import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import {
  Building2,
  User,
  Users,
  Hash,
  FileText,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Check,
  Search,
  Loader2,
} from "lucide-react";

/* =========================================================
   REGEX
========================================================= */

// Only letters and spaces
const lettersOnlyRegex = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;

// Exactly 10 digits
const phoneRegex = /^[0-9]{10}$/;

const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Other",
];

/* =========================================================
   VALIDATION SCHEMA
========================================================= */

const schema = z.object({
  /* =========================
     COLLEGE DETAILS
  ========================= */

  collegeName: z
    .string()
    .trim()
    .min(2, "College name must be at least 2 characters")
    .max(150, "College name must not exceed 150 characters"),

  state: z
    .string()
    .trim()
    .min(1, "State is required"),

  city: z
    .string()
    .trim()
    .min(2, "City is required")
    .max(50, "City name must not exceed 50 characters")
    .regex(
      lettersOnlyRegex,
      "City can contain only letters and spaces"
    ),

  courses: z
    .array(z.string())
    .min(1, "Please select at least one course"),

  collegeEmail: z
    .string()
    .trim()
    .min(1, "College email is required")
    .email("Please enter a valid email address")
    .max(100, "Email address is too long"),

  collegeContactNumber: z
    .string()
    .regex(
      phoneRegex,
      "Contact number must contain exactly 10 digits"
    ),

  /* =========================
     TPO / PLACEMENT HEAD
  ========================= */

  tpoName: z
    .string()
    .trim()
    .min(2, "TPO / Placement Head name is required")
    .max(100, "Name must not exceed 100 characters")
    .regex(
      lettersOnlyRegex,
      "Name can contain only letters and spaces"
    ),

  tpoEmail: z
    .string()
    .trim()
    .min(1, "TPO email is required")
    .email("Please enter a valid TPO email")
    .max(100, "Email address is too long"),

  tpoContactNumber: z
    .string()
    .regex(
      phoneRegex,
      "Contact number must contain exactly 10 digits"
    ),

  /* =========================
     TPO COORDINATOR
  ========================= */

  coordinatorName: z
    .string()
    .trim()
    .min(2, "Coordinator name is required")
    .max(100, "Name must not exceed 100 characters")
    .regex(
      lettersOnlyRegex,
      "Name can contain only letters and spaces"
    ),

  coordinatorEmail: z
    .string()
    .trim()
    .min(1, "Coordinator email is required")
    .email("Please enter a valid coordinator email")
    .max(100, "Email address is too long"),

  coordinatorContactNumber: z
    .string()
    .regex(
      phoneRegex,
      "Contact number must contain exactly 10 digits"
    ),

  /* =========================
     STUDENT STRENGTH
  ========================= */

  studentsPlacementYear: z.coerce
    .number()
    .int("Student count must be a whole number")
    .min(1, "Student count must be at least 1")
    .max(100000, "Student count cannot exceed 100,000"),

  studentsInternship: z.coerce
    .number()
    .int("Student count must be a whole number")
    .min(1, "Student count must be at least 1")
    .max(100000, "Student count cannot exceed 100,000"),

  /* =========================
     REQUIREMENTS
  ========================= */

  requirements: z
    .array(z.string())
    .min(1, "Please select at least one requirement"),

  additionalRequirements: z
    .string()
    .trim()
    .max(
      500,
      "Additional requirements cannot exceed 500 characters"
    )
    .optional(),
});

/* =========================================================
   OPTIONS
========================================================= */

const AVAILABLE_COURSES = [
  "B.Tech",
  "MBA",
  "BCA",
  "MCA",
  "BBA",
  "B.Com",
  "M.Tech",
  "Other",
];

const AVAILABLE_REQUIREMENTS = [
  "Campus Placement",
  "Internship",
  "Industry Workshop",
  "Career Program",
  "Other",
];

/* =========================================================
   REUSABLE STYLES
========================================================= */

const inputBase =
  "w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#002068] outline-none transition placeholder:text-slate-400 hover:border-[#B8C9E5] focus:border-[#003399] focus:ring-2 focus:ring-[#003399]/10";

const labelBase =
  "mb-1.5 block text-sm font-medium text-[#002068]";

const sectionBase =
  "space-y-5 pt-7 border-t border-[#E5EBF5] first:border-t-0 first:pt-0";

const sectionTitle =
  "flex items-center gap-3 text-base font-semibold text-[#002068]";

const iconWrapper =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF3FF]";

const errorClass =
  "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-500/10";

/* =========================================================
   ERROR MESSAGE
========================================================= */

const FieldError = ({ message }) => {
  if (!message) return null;

  return (
    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
};

/* =========================================================
   CUSTOM STATE SELECTOR UI
========================================================= */

const StateSelect = ({ value, onChange, error }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  const filteredStates = INDIAN_STATES.filter((st) =>
    st.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <div ref={dropdownRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`${inputBase} ${error ? errorClass : "border-[#DCE5F2]"
          } flex items-center justify-between text-left cursor-pointer`}
      >
        <span className={value ? "text-[#002068] font-medium" : "text-slate-400"}>
          {value || "Select State"}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-60 overflow-hidden rounded-xl border border-[#DCE5F2] bg-white shadow-xl">
          <div className="border-b border-slate-100 p-2 bg-slate-50/60">
            <div className="relative flex items-center">
              <Search className="absolute left-3 h-3.5 w-3.5 text-slate-400" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search state..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="w-full rounded-md border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-[#002068] outline-none focus:border-[#003399]"
              />
            </div>
          </div>

          <div className="max-h-48 overflow-y-auto py-1">
            {filteredStates.length > 0 ? (
              filteredStates.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    onChange(st);
                    setIsOpen(false);
                    setSearch("");
                  }}
                  className={`flex w-full items-center justify-between px-4 py-2.5 text-xs text-left transition hover:bg-[#EEF3FF] ${value === st
                      ? "bg-[#EEF3FF] font-semibold text-[#003399]"
                      : "text-[#002068]"
                    }`}
                >
                  <span>{st}</span>
                  {value === st && <Check className="h-4 w-4 text-[#003399]" />}
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-center text-xs text-slate-400">
                No matching state found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function PartnerWithHireShalaForm({
  onSubmitted,
  isSubmitted: controlledIsSubmitted,
  setIsSubmitted: controlledSetIsSubmitted,
}) {
  const [internalIsSubmitted, setInternalIsSubmitted] = useState(false);

  const isSubmitted =
    controlledIsSubmitted !== undefined
      ? controlledIsSubmitted
      : internalIsSubmitted;
  const setIsSubmitted =
    controlledSetIsSubmitted || setInternalIsSubmitted;

  const successCardRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    if (isSubmitted && successCardRef.current) {
      successCardRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [isSubmitted]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),

    defaultValues: {
      collegeName: "",
      state: "",
      city: "",
      courses: [],
      collegeEmail: "",
      collegeContactNumber: "",

      tpoName: "",
      tpoEmail: "",
      tpoContactNumber: "",

      coordinatorName: "",
      coordinatorEmail: "",
      coordinatorContactNumber: "",

      studentsPlacementYear: "",
      studentsInternship: "",

      requirements: [],
      additionalRequirements: "",
    },

    mode: "onSubmit",
  });

  const selectedState = watch("state") || "";
  const selectedCourses = watch("courses") || [];
  const selectedRequirements = watch("requirements") || [];
  const additionalRequirements =
    watch("additionalRequirements") || "";

  /* =========================================================
     TOGGLE CHIP
  ========================================================= */

  const toggleSelection = (
    item,
    fieldName,
    currentList = []
  ) => {
    if (currentList.includes(item)) {
      setValue(
        fieldName,
        currentList.filter((value) => value !== item),
        {
          shouldValidate: true,
          shouldDirty: true,
        }
      );
    } else {
      setValue(
        fieldName,
        [...currentList, item],
        {
          shouldValidate: true,
          shouldDirty: true,
        }
      );
    }
  };

  /* =========================================================
     SUBMIT
  ========================================================= */

  const onSubmit = async (data) => {
    try {
      console.log("Form Data Validated Successfully:", data);

      // API call / network delay simulation
      await new Promise((resolve) => setTimeout(resolve, 800));

      setIsSubmitted(true);
      onSubmitted?.();
    } catch (error) {
      console.error("Enquiry submission failed:", error);
    }
  };

  /* =========================================================
     SUCCESS STATE
  ========================================================= */

  if (isSubmitted) {
    return (
      <section
        ref={successCardRef}
        className="flex flex-1 min-h-[75vh] items-center justify-center bg-[#F8F9FF] px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="w-full max-w-3xl">
          <div className="rounded-3xl border border-[#DCE5F2] bg-white px-6 py-14 text-center shadow-[0_20px_60px_rgba(0,32,104,0.08)] sm:px-12 sm:py-16">

            {/* Success Icon */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
              <CheckCircle2 className="h-10 w-10 text-emerald-600" />
            </div>

            {/* Label */}
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#003399]">
              Enquiry Received
            </p>

            {/* Heading */}
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#002068] sm:text-3xl">
              Thank You for Partnering With HireShala
            </h2>

            {/* Description */}
            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Your college requirements have been submitted successfully.
              Our partnership team will review the information and contact
              you shortly.
            </p>

            {/* Button */}
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setTimeout(() => {
                  formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 50);
              }}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#003399] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#002776] hover:shadow-lg"
            >
              Submit Another Enquiry
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================
     FORM
  ========================================================= */

  return (
    <div ref={formRef} className="min-h-screen bg-[#F8F9FF] px-4 py-12 font-sans sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-8">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="space-y-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE5F2] bg-white px-4 py-1.5 text-xs font-semibold text-[#003399] shadow-sm">
            <Building2 className="h-4 w-4 text-[#003399]" />
            <span>College Enquiry</span>
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#002068] sm:text-4xl">
              Partner With HireShala
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Share your requirements. Our team will connect
              with your college.
            </p>
          </div>
        </div>

        {/* =================================================
            FORM CARD
        ================================================= */}

        <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-[0_8px_30px_rgba(0,32,104,0.06)] sm:p-10">

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-7"
          >

            {/* =================================================
                SECTION 1 — COLLEGE DETAILS
            ================================================= */}

            <section className={sectionBase}>
              <div className={sectionTitle}>
                <div className={iconWrapper}>
                  <Building2 className="h-5 w-5 text-[#003399]" />
                </div>

                <span>College Details</span>
              </div>

              {/* College Name */}

              <div>
                <label className={labelBase}>
                  College / Institution Name{" "}
                  <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  placeholder="e.g. Indian Institute of Technology"
                  {...register("collegeName")}
                  className={`${inputBase} ${errors.collegeName
                      ? errorClass
                      : "border-[#DCE5F2]"
                    }`}
                />

                <FieldError
                  message={errors.collegeName?.message}
                />
              </div>

              {/* State / City */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelBase}>
                    State{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <StateSelect
                    value={selectedState}
                    onChange={(st) =>
                      setValue("state", st, {
                        shouldValidate: true,
                        shouldDirty: true,
                      })
                    }
                    error={errors.state}
                  />

                  <FieldError
                    message={errors.state?.message}
                  />
                </div>

                <div>
                  <label className={labelBase}>
                    City{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. Bhopal"
                    {...register("city", {
                      onChange: (event) => {
                        event.target.value =
                          event.target.value.replace(
                            /[^A-Za-z\s]/g,
                            ""
                          );
                      },
                    })}
                    className={`${inputBase} ${errors.city
                        ? errorClass
                        : "border-[#DCE5F2]"
                      }`}
                  />

                  <FieldError
                    message={errors.city?.message}
                  />
                </div>
              </div>

              {/* Courses */}

              <div>
                <label className={labelBase}>
                  Courses Offered{" "}
                  <span className="text-red-500">*</span>
                </label>

                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_COURSES.map((course) => {
                    const isSelected =
                      selectedCourses.includes(course);

                    return (
                      <button
                        key={course}
                        type="button"
                        onClick={() =>
                          toggleSelection(
                            course,
                            "courses",
                            selectedCourses
                          )
                        }
                        className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition ${isSelected
                            ? "border-[#003399] bg-[#003399] text-white shadow-sm"
                            : "border-[#DCE5F2] bg-white text-[#002068] hover:border-[#003399] hover:bg-[#EEF3FF]"
                          }`}
                      >
                        {course}
                      </button>
                    );
                  })}
                </div>

                <FieldError
                  message={errors.courses?.message}
                />
              </div>

              {/* College Email / Contact */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelBase}>
                    College Email{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="email"
                    placeholder="info@college.edu"
                    {...register("collegeEmail")}
                    className={`${inputBase} ${errors.collegeEmail
                        ? errorClass
                        : "border-[#DCE5F2]"
                      }`}
                  />

                  <FieldError
                    message={errors.collegeEmail?.message}
                  />
                </div>

                <div>
                  <label className={labelBase}>
                    College Contact Number{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="9876543210"
                    {...register(
                      "collegeContactNumber",
                      {
                        onChange: (event) => {
                          event.target.value =
                            event.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10);
                        },
                      }
                    )}
                    className={`${inputBase} ${errors.collegeContactNumber
                        ? errorClass
                        : "border-[#DCE5F2]"
                      }`}
                  />

                  <FieldError
                    message={
                      errors.collegeContactNumber?.message
                    }
                  />
                </div>
              </div>
            </section>

            {/* =================================================
                SECTION 2 — TPO
            ================================================= */}

            <section className={sectionBase}>
              <div className={sectionTitle}>
                <div className={iconWrapper}>
                  <User className="h-5 w-5 text-[#003399]" />
                </div>

                <span>TPO / Placement Head</span>
              </div>

              {/* TPO Name */}

              <div>
                <label className={labelBase}>
                  TPO / Placement Head Name{" "}
                  <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  placeholder="e.g. Rajesh Kumar"
                  {...register("tpoName", {
                    onChange: (event) => {
                      event.target.value =
                        event.target.value.replace(
                          /[^A-Za-z\s]/g,
                          ""
                        );
                    },
                  })}
                  className={`${inputBase} ${errors.tpoName
                      ? errorClass
                      : "border-[#DCE5F2]"
                    }`}
                />

                <FieldError
                  message={errors.tpoName?.message}
                />
              </div>

              {/* TPO Email / Contact */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelBase}>
                    TPO Email{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="email"
                    placeholder="tpo@college.edu"
                    {...register("tpoEmail")}
                    className={`${inputBase} ${errors.tpoEmail
                        ? errorClass
                        : "border-[#DCE5F2]"
                      }`}
                  />

                  <FieldError
                    message={errors.tpoEmail?.message}
                  />
                </div>

                <div>
                  <label className={labelBase}>
                    TPO Contact Number{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="9876543210"
                    {...register("tpoContactNumber", {
                      onChange: (event) => {
                        event.target.value =
                          event.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10);
                      },
                    })}
                    className={`${inputBase} ${errors.tpoContactNumber
                        ? errorClass
                        : "border-[#DCE5F2]"
                      }`}
                  />

                  <FieldError
                    message={
                      errors.tpoContactNumber?.message
                    }
                  />
                </div>
              </div>
            </section>

            {/* =================================================
                SECTION 3 — COORDINATOR
            ================================================= */}

            <section className={sectionBase}>
              <div className={sectionTitle}>
                <div className={iconWrapper}>
                  <Users className="h-5 w-5 text-[#003399]" />
                </div>

                <span>TPO Coordinator</span>
              </div>

              {/* Coordinator Name */}

              <div>
                <label className={labelBase}>
                  Coordinator Name{" "}
                  <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  placeholder="e.g. Anita Sharma"
                  {...register("coordinatorName", {
                    onChange: (event) => {
                      event.target.value =
                        event.target.value.replace(
                          /[^A-Za-z\s]/g,
                          ""
                        );
                    },
                  })}
                  className={`${inputBase} ${errors.coordinatorName
                      ? errorClass
                      : "border-[#DCE5F2]"
                    }`}
                />

                <FieldError
                  message={errors.coordinatorName?.message}
                />
              </div>

              {/* Coordinator Email / Contact */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelBase}>
                    Coordinator Email{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="email"
                    placeholder="coordinator@college.edu"
                    {...register("coordinatorEmail")}
                    className={`${inputBase} ${errors.coordinatorEmail
                        ? errorClass
                        : "border-[#DCE5F2]"
                      }`}
                  />

                  <FieldError
                    message={
                      errors.coordinatorEmail?.message
                    }
                  />
                </div>

                <div>
                  <label className={labelBase}>
                    Coordinator Contact Number{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="9876543210"
                    {...register(
                      "coordinatorContactNumber",
                      {
                        onChange: (event) => {
                          event.target.value =
                            event.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10);
                        },
                      }
                    )}
                    className={`${inputBase} ${errors.coordinatorContactNumber
                        ? errorClass
                        : "border-[#DCE5F2]"
                      }`}
                  />

                  <FieldError
                    message={
                      errors.coordinatorContactNumber
                        ?.message
                    }
                  />
                </div>
              </div>
            </section>

            {/* =================================================
                SECTION 4 — STUDENT STRENGTH
            ================================================= */}

            <section className={sectionBase}>
              <div className={sectionTitle}>
                <div className={iconWrapper}>
                  <Hash className="h-5 w-5 text-[#003399]" />
                </div>

                <span>Student Strength</span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Placement */}

                <div>
                  <label className={labelBase}>
                    Students Ready for Placement This Year{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="number"
                    min={1}
                    max={100000}
                    step={1}
                    inputMode="numeric"
                    placeholder="e.g. 250"
                    {...register(
                      "studentsPlacementYear"
                    )}
                    className={`${inputBase} ${errors.studentsPlacementYear
                        ? errorClass
                        : "border-[#DCE5F2]"
                      }`}
                  />

                  <FieldError
                    message={
                      errors.studentsPlacementYear
                        ?.message
                    }
                  />
                </div>

                {/* Internship */}

                <div>
                  <label className={labelBase}>
                    Students Ready for Internship{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="number"
                    min={1}
                    max={100000}
                    step={1}
                    inputMode="numeric"
                    placeholder="e.g. 180"
                    {...register("studentsInternship")}
                    className={`${inputBase} ${errors.studentsInternship
                        ? errorClass
                        : "border-[#DCE5F2]"
                      }`}
                  />

                  <FieldError
                    message={
                      errors.studentsInternship?.message
                    }
                  />
                </div>
              </div>
            </section>

            {/* =================================================
                SECTION 5 — REQUIREMENT
            ================================================= */}

            <section className={sectionBase}>
              <div className={sectionTitle}>
                <div className={iconWrapper}>
                  <FileText className="h-5 w-5 text-[#003399]" />
                </div>

                <span>
                  Requirement{" "}
                  <span className="text-red-500">*</span>
                </span>
              </div>

              {/* Requirement Chips */}

              <div className="flex flex-wrap gap-2">
                {AVAILABLE_REQUIREMENTS.map((requirement) => {
                  const isSelected =
                    selectedRequirements.includes(
                      requirement
                    );

                  return (
                    <button
                      key={requirement}
                      type="button"
                      onClick={() =>
                        toggleSelection(
                          requirement,
                          "requirements",
                          selectedRequirements
                        )
                      }
                      className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition ${isSelected
                          ? "border-[#003399] bg-[#003399] text-white shadow-sm"
                          : "border-[#DCE5F2] bg-white text-[#002068] hover:border-[#003399] hover:bg-[#EEF3FF]"
                        }`}
                    >
                      {requirement}
                    </button>
                  );
                })}
              </div>

              <FieldError
                message={errors.requirements?.message}
              />

              {/* Additional Requirements */}

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-sm font-medium text-[#002068]">
                    Additional Requirements
                  </label>

                  <span
                    className={`text-xs ${additionalRequirements.length > 450
                        ? "text-orange-500"
                        : "text-slate-400"
                      }`}
                  >
                    {additionalRequirements.length}/500
                  </span>
                </div>

                <textarea
                  rows={4}
                  maxLength={500}
                  placeholder="Tell us more about what your college needs..."
                  {...register("additionalRequirements")}
                  className={`${inputBase} resize-none border-[#DCE5F2]`}
                />

                <FieldError
                  message={
                    errors.additionalRequirements?.message
                  }
                />
              </div>
            </section>

            {/* =================================================
                SUBMIT
            ================================================= */}

            <div className="border-t border-[#E5EBF5] pt-7">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#003399] py-3.5 font-semibold text-white shadow-[0_8px_20px_rgba(0,51,153,0.18)] transition hover:bg-[#002776] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Submitting Enquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Enquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-slate-500">
                Our team will review your requirements and
                connect with your college.
              </p>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}