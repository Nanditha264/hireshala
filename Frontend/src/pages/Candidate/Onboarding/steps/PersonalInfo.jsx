import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../Components/Header";
import Stepper from "../Components/Stepper";
import BasicDetails from "../Components/BasicDetails";
import CurrentAddress from "../Components/CurrentAddress";
import PermanentAddress from "../Components/PermanentAddress";
import SaveAndContinue from "../Components/SaveAndContinue";
import { updateCandidatePersonal, getCandidateProfile } from "../../../../services/candidate/candidateServices.js";
import { tokenStorage } from "../../../../utils/helper/tokenStorage";
import { formDataStorage } from "../../../../utils/helper/storageHelper";

// ================= VALIDATION HELPERS =================
const NAME_REGEX = /^[a-zA-Z\s'-]+$/;
const CITY_REGEX = /^[a-zA-Z\s'-]+$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;
const PIN_REGEX = /^\d{6}$/;

// Only these domain endings are accepted. Any provider is fine
// (gmail, yahoo, a company domain) as long as it ends in one of these.
// A Set rather than an array — .has() is a direct lookup instead of a scan.
const ALLOWED_TLDS = new Set(["com", "in"]);

const DIGIT_ONLY_FIELDS = {
  contactNumber: 10,
  whatsappNumber: 10,
  currentPin: 6,
  permanentPin: 6,
};

const STORAGE_KEY = "candidate_personal_info";

const getSignupInfo = () => {
  try {
    const signupInfo = tokenStorage.getCandidateSignupInfo() || {};
    let first = signupInfo.firstName || tokenStorage.getCandidateFirstName() || "";
    let last = signupInfo.lastName || tokenStorage.getCandidateLastName() || "";
    let email = signupInfo.email || tokenStorage.getCandidateEmail() || tokenStorage.getUserEmail() || "";

    if (!first && tokenStorage.getUserName()) {
      const parts = tokenStorage.getUserName().trim().split(" ");
      first = parts[0] || "";
      last = parts.slice(1).join(" ") || "";
    }

    return { first, last, email };
  } catch (err) {
    console.error("Failed to retrieve signup info:", err);
    return { first: "", last: "", email: "" };
  }
};

const INITIAL_FORM_DATA = {
  firstName: "",
  lastName: "",
  email: "",
  gender: "",
  contactNumber: "",
  whatsappNumber: "",
  sameAsContact: false,
  dob: "",
  currentState: "",
  currentCity: "",
  currentPin: "",
  currentAddress: "",
  permanentState: "",
  permanentCity: "",
  permanentPin: "",
  permanentAddress: "",
  sameAsCurrent: false,
};

// Each helper returns an error message, or "" when the value is fine.
// Pulled out of validateForm so no single function carries every branch.

const validateName = (value, label, minLength) => {
  if (!value.trim()) return `${label} is required`;
  if (!NAME_REGEX.test(value.trim()))
    return `${label} must contain only letters`;
  if (minLength && value.trim().length < minLength)
    return `${label} must be at least ${minLength} characters`;
  return "";
};

const validateEmail = (value) => {
  if (!value.trim()) return "Email Address is required";
  if (!EMAIL_REGEX.test(value.trim())) return "Enter a valid email address";

  // Everything after the last dot — "com" in mail.yahoo.com, "in" in company.in
  const tld = value.trim().split("@")[1]?.toLowerCase().split(".").pop();
  if (!ALLOWED_TLDS.has(tld)) return "Email must end in .com or .in";

  return "";
};

const validatePhone = (value, requiredLabel, invalidLabel) => {
  if (!value.trim()) return `${requiredLabel} is required`;
  if (!PHONE_REGEX.test(value)) return `Enter a valid 10-digit ${invalidLabel}`;
  return "";
};

const validateDob = (value) => {
  if (!value) return "Date of Birth is required";
  const selectedDate = new Date(value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (selectedDate > today) return "Date of Birth cannot be in the future";
  return "";
};

const validateCity = (value) => {
  if (!value.trim()) return "City is required";
  if (!CITY_REGEX.test(value.trim())) return "City must contain only letters";
  if (value.trim().length < 2) return "City must be at least 2 characters";
  return "";
};

const validatePin = (value) => {
  if (!value.trim()) return "Pin Code is required";
  if (!PIN_REGEX.test(value)) return "Pin Code must be exactly 6 digits";
  return "";
};

function PersonalInfo() {
  const [formData, setFormData] = useState(() => {
    const signup = getSignupInfo();
    try {
      const savedData = formDataStorage.get(STORAGE_KEY);
      if (savedData) {
        return {
          ...INITIAL_FORM_DATA,
          ...savedData,
          firstName: signup.first || savedData.firstName || "",
          lastName: signup.last || savedData.lastName || "",
          email: signup.email || savedData.email || "",
        };
      }
    } catch (e) {
      console.error("Failed to load personal info from localStorage:", e);
    }
    return {
      ...INITIAL_FORM_DATA,
      firstName: signup.first || "",
      lastName: signup.last || "",
      email: signup.email || "",
    };
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const loadProfileData = async () => {
      try {
        const res = await getCandidateProfile();
        if (res?.success && isMounted) {
          const c = res.data?.data || res.data || {};
          const personal = c.personal || {};
          const current = personal.currentAddress || {};
          const permanent = personal.permanentAddress || {};

          let dobStr = "";
          if (personal.dateOfBirth) {
            try {
              dobStr = new Date(personal.dateOfBirth).toISOString().split("T")[0];
            } catch (e) {
              dobStr = String(personal.dateOfBirth).slice(0, 10);
            }
          }

          setFormData((prev) => {
            const updated = {
              ...prev,
              firstName: c.firstName || prev.firstName || "",
              lastName: c.lastName || prev.lastName || "",
              email: c.email || prev.email || "",
              gender: personal.gender || prev.gender || "",
              contactNumber: personal.contactNumber || prev.contactNumber || "",
              whatsappNumber: personal.whatsappNumber || prev.whatsappNumber || "",
              sameAsContact: Boolean(personal.contactNumber && personal.contactNumber === personal.whatsappNumber),
              dob: dobStr || prev.dob || "",
              currentState: current.state || prev.currentState || "",
              currentCity: current.city || prev.currentCity || "",
              currentPin: current.pincode || prev.currentPin || "",
              currentAddress: current.addressLine1 || prev.currentAddress || "",
              permanentState: permanent.state || prev.permanentState || "",
              permanentCity: permanent.city || prev.permanentCity || "",
              permanentPin: permanent.pincode || prev.permanentPin || "",
              permanentAddress: permanent.addressLine1 || prev.permanentAddress || "",
              sameAsCurrent: permanent.sameAsCurrent !== undefined ? permanent.sameAsCurrent : prev.sameAsCurrent,
            };
            try {
              formDataStorage.save(STORAGE_KEY, updated);
            } catch (err) {
              console.debug("Failed to persist personal info draft:", err);
            }
            return updated;
          });
        }
      } catch (err) {
        console.error("Failed to load candidate personal profile:", err);
      }
    };

    const signup = getSignupInfo();
    setFormData((prev) => ({
      ...prev,
      firstName: signup.first || prev.firstName,
      lastName: signup.last || prev.lastName,
      email: signup.email || prev.email,
    }));

    loadProfileData();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    try {
      formDataStorage.save(STORAGE_KEY, formData);
    } catch (e) {
      console.error("Failed to save personal info to localStorage:", e);
    }
  }, [formData]);

  // Clears a field's error, plus any mirrored field that just changed with it
  const clearFieldErrors = (name, mirrorKeys = []) => {
    setErrors((prev) => {
      const next = { ...prev, [name]: "" };
      mirrorKeys.forEach((key) => {
        next[key] = "";
      });
      return next;
    });
  };

  // First / Last Name — letters only, capped at 30
  const handleNameChange = (name, value) => {
    const lettersOnly = value.replace(/[^a-zA-Z\s'-]/g, "").slice(0, 30);
    setFormData((prev) => ({ ...prev, [name]: lettersOnly }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Current / Permanent City — letters only, mirrors when "same as current"
  const handleCityChange = (name, value) => {
    const cityLettersOnly = value.replace(/[^a-zA-Z\s'-]/g, "").slice(0, 30);
    setFormData((prev) => {
      const updated = { ...prev, [name]: cityLettersOnly };
      if (prev.sameAsCurrent && name === "currentCity") {
        updated.permanentCity = cityLettersOnly;
      }
      return updated;
    });
    // Clear the mirrored field's error too — its value just changed as well
    const mirrors =
      formData.sameAsCurrent && name === "currentCity" ? ["permanentCity"] : [];
    clearFieldErrors(name, mirrors);
  };

  // Phone numbers and pin codes — digits only, capped per field
  const handleDigitChange = (name, value) => {
    const digitsOnly = value
      .replace(/\D/g, "")
      .slice(0, DIGIT_ONLY_FIELDS[name]);
    setFormData((prev) => {
      const updated = { ...prev, [name]: digitsOnly };
      if (prev.sameAsContact && name === "contactNumber") {
        updated.whatsappNumber = digitsOnly;
      }
      if (prev.sameAsCurrent && name === "currentPin") {
        updated.permanentPin = digitsOnly;
      }
      return updated;
    });

    const mirrors = [];
    if (formData.sameAsContact && name === "contactNumber")
      mirrors.push("whatsappNumber");
    if (formData.sameAsCurrent && name === "currentPin")
      mirrors.push("permanentPin");
    clearFieldErrors(name, mirrors);
  };

  // "Same as Current Address" — copies all four fields across
  const handleSameAsCurrentChange = (checked) => {
    setFormData((prev) => ({
      ...prev,
      sameAsCurrent: checked,
      permanentState: checked ? prev.currentState : "",
      permanentCity: checked ? prev.currentCity : "",
      permanentPin: checked ? prev.currentPin : "",
      permanentAddress: checked ? prev.currentAddress : "",
    }));
    // Ticking the box fills the permanent fields, so drop their errors
    if (checked) {
      setErrors((prev) => ({
        ...prev,
        permanentState: "",
        permanentCity: "",
        permanentPin: "",
        permanentAddress: "",
      }));
    }
  };

  // Everything else — plain text, selects and checkboxes
  const handleGenericChange = (name, value, type, checked) => {
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
      if (prev.sameAsCurrent) {
        if (name === "currentState") updated.permanentState = value;
        if (name === "currentCity") updated.permanentCity = value;
        if (name === "currentAddress") updated.permanentAddress = value;
      }
      return updated;
    });

    const mirrors = [];
    if (formData.sameAsCurrent) {
      if (name === "currentState") mirrors.push("permanentState");
      if (name === "currentAddress") mirrors.push("permanentAddress");
    }
    clearFieldErrors(name, mirrors);
  };

  // Dispatches to the handler that matches the field
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "firstName" || name === "lastName") {
      handleNameChange(name, value);
    } else if (name === "currentCity" || name === "permanentCity") {
      handleCityChange(name, value);
    } else if (DIGIT_ONLY_FIELDS[name] !== undefined) {
      handleDigitChange(name, value);
    } else if (name === "sameAsCurrent") {
      handleSameAsCurrentChange(checked);
    } else {
      handleGenericChange(name, value, type, checked);
    }
  };

  const handleSameAsContactChange = (e) => {
    const checked = e.target.checked;
    setFormData((prev) => ({
      ...prev,
      sameAsContact: checked,
      whatsappNumber: checked ? prev.contactNumber : "",
    }));
    // The WhatsApp field just took the contact number's value
    if (checked) setErrors((prev) => ({ ...prev, whatsappNumber: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    // Insertion order matters — handleSubmit scrolls to the first key
    const assign = (key, message) => {
      if (message) newErrors[key] = message;
    };

    assign("firstName", validateName(formData.firstName, "First Name", 2));
    assign("lastName", validateName(formData.lastName, "Last Name"));
    assign("email", validateEmail(formData.email));
    if (!formData.gender) assign("gender", "Please select gender");
    assign(
      "contactNumber",
      validatePhone(formData.contactNumber, "Contact Number", "contact number"),
    );
    assign(
      "whatsappNumber",
      validatePhone(
        formData.whatsappNumber,
        "WhatsApp Number",
        "WhatsApp number",
      ),
    );
    assign("dob", validateDob(formData.dob));

    assign("currentState", formData.currentState ? "" : "State is required");
    assign("currentCity", validateCity(formData.currentCity));
    assign("currentPin", validatePin(formData.currentPin));
    assign(
      "currentAddress",
      formData.currentAddress.trim() ? "" : "Current Address is required",
    );

    assign(
      "permanentState",
      formData.permanentState ? "" : "State is required",
    );
    assign("permanentCity", validateCity(formData.permanentCity));
    assign("permanentPin", validatePin(formData.permanentPin));
    assign(
      "permanentAddress",
      formData.permanentAddress.trim() ? "" : "Permanent Address is required",
    );

    setErrors(newErrors);
    return newErrors;
  };

  const handleSubmit = async () => {
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      try {
        setIsLoading(true);

        // Prepare data in the format expected by backend
        const personalData = {
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          gender: formData.gender,
          dateOfBirth: formData.dob,
          contactNumber: formData.contactNumber,
          whatsappNumber: formData.whatsappNumber,
          currentAddress: {
            addressLine1: formData.currentAddress.trim(),
            city: formData.currentCity.trim(),
            state: formData.currentState,
            country: "India",
            pincode: formData.currentPin,
          },
          permanentAddress: {
            addressLine1: formData.permanentAddress.trim(),
            city: formData.permanentCity.trim(),
            state: formData.permanentState,
            country: "India",
            pincode: formData.permanentPin,
            sameAsCurrent: formData.sameAsCurrent,
          },
        };

        // Call the API service
        const response = await updateCandidatePersonal(personalData);

        if (response.success) {
          // Store firstName from formData to localStorage
          tokenStorage.setCandidateFirstName(formData.firstName);

          // Keep data in localStorage - user might come back to this step
          // Data will only be cleared after final form submission

          toast.success(
            response.message || "Personal information updated successfully!",
          );
          navigate("/academic-credentials");
        } else {
          toast.error(
            response.message || "Failed to update personal information",
          );
        }
      } catch (error) {
        console.error("Error submitting personal info:", error);
        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          "An error occurred while updating personal information";
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    // On a phone the failing field is often far off screen, so jump to it.
    const firstErrorField = document.getElementById(Object.keys(newErrors)[0]);
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
      firstErrorField.focus({ preventScroll: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FC]">
      <Header />

      {/* Tighter top spacing on phones; original values from 768px up.
          min-w-0 stops long values forcing the page wider than the screen. */}
      <div className="mx-auto w-full min-w-0 max-w-[1160px] px-4 pt-6 pb-2 md:px-8 md:py-6 lg:px-[44px] lg:py-8">
        <Stepper currentStep={0} />

        <div className="mt-1 md:mt-3">
          <BasicDetails
            formData={formData}
            errors={errors}
            onChange={handleChange}
            onSameAsContactChange={handleSameAsContactChange}
          />

          <CurrentAddress
            formData={formData}
            errors={errors}
            onChange={handleChange}
          />

          <PermanentAddress
            formData={formData}
            errors={errors}
            onChange={handleChange}
          />

          <SaveAndContinue onClick={handleSubmit} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}

export default PersonalInfo;
