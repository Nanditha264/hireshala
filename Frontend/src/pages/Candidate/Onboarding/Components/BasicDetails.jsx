import CustomSelect from "./CustomSelect";
import DobPicker from "./DobPicker";
import { MailIcon, PhoneIcon } from "./Icons";
import { GENDERS } from "../constants/onboarding";

// Phone: 44px tall, 16px text (under 16px makes iOS Safari zoom the page in
// on focus). From 768px up these revert to the original 40px / text-sm.
const inputStyle =
  "w-full h-12 md:h-[46px] border border-[#C3C6D5] rounded-lg px-4 text-base md:text-[15px] " +
  "text-[#31373F] outline-none focus:border-[#012C95]";

// Youngest a person can be to complete onboarding.
const MIN_AGE_YEARS = 16;

function BasicDetails({
  formData,
  errors,
  onChange,
  onSameAsContactChange,
  onChangeEmailClick,
  dobMin,
  dobMax,
  emailMaxLength,
}) {
  // Latest allowed DOB = today minus MIN_AGE_YEARS, so the person must be
  // at least 16 to select it. Falls back to this when the parent doesn't
  // pass a stricter dobMax down.
  const getDefaultDobMax = () => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - MIN_AGE_YEARS);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  // Fall back to sane defaults if the parent doesn't pass these down
  const resolvedDobMax = dobMax || getDefaultDobMax();
  const resolvedDobMin = dobMin || "1950-01-01";
  const resolvedEmailMaxLength = emailMaxLength || 100;

  return (
    // Tighter top padding than bottom, so the heading sits higher in the card
    <div className="bg-white rounded-2xl md:rounded-[28px] border border-[#C3C6D5] px-4 pt-3 pb-5 md:px-8 md:pt-3 md:pb-6">
      <h2 className="text-[18px] md:text-[20px] font-semibold text-[#171E21]">Basic Details</h2>
      <p className="text-sm text-[#64748B] -mt-0.5 mb-4 md:mb-5">
        Provide your contact details so recruiters can reach you.
      </p>

      {/* Single column on phones, your original 2-column grid from 768px up.
          order- classes put DOB above Contact Number on phones only. */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 md:gap-6">
        {/* The -mt-* below are desktop row-alignment tweaks — scoped to md:
            so they don't pull fields into each other in the phone stack. */}
        <div className="md:col-span-1 md:-mt-2">
          <label htmlFor="firstName" className="text-sm font-medium text-[#64748B]">
            <b>First Name</b><span className="text-red-500">*</span>
          </label>

          <input
            id="firstName"
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={onChange}
            maxLength={30}
            placeholder="e.g. Ayush"
            autoComplete="given-name"
            className={inputStyle}
          />

          {errors.firstName && (
            <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
          )}
        </div>

        <div className="md:col-span-1 md:-mt-2">
          <label htmlFor="lastName" className="text-sm font-medium text-[#64748B]">
            <b>Last Name</b><span className="text-red-500">*</span>
          </label>

          <input
            id="lastName"
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={onChange}
            maxLength={30}
            placeholder="e.g. Yadav"
            autoComplete="family-name"
            className={inputStyle}
          />

          {errors.lastName && (
            <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="email" className="text-sm font-medium text-[#64748B]">
              <b>Email Address</b><span className="text-red-500">*</span>
            </label>
            {onChangeEmailClick && (
              <button
                type="button"
                onClick={onChangeEmailClick}
                className="text-xs font-semibold text-[#012C95] hover:underline cursor-pointer"
              >
                Change Email
              </button>
            )}
          </div>

          <div className="relative mt-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center">
              <MailIcon className="w-[16px] h-[16px] text-[#64748B]" />
            </span>

            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={onChange}
              disabled
              readOnly
              maxLength={resolvedEmailMaxLength}
              placeholder="abc@gmail.com"
              autoComplete="email"
              className={`${inputStyle} pl-9 bg-[#F1F5F9] text-[#64748B] cursor-not-allowed border-[#CBD5E1] focus:border-[#CBD5E1]`}
            />
          </div>

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Gender — custom dropdown */}
        <div className="md:col-span-1">
          <CustomSelect
            label="Gender"
            required
            name="gender"
            value={formData.gender}
            onChange={onChange}
            options={GENDERS}
            placeholder="Select an option"
            error={errors.gender}
          />
        </div>

        {/* Contact Number — phone icon inside input, digits only, up to 10 */}
        <div className="order-2 md:order-none">
          <label htmlFor="contactNumber" className="text-sm font-medium text-[#64748B]">
            <b>Contact Number</b><span className="text-red-500">*</span>
          </label>

          <div className="relative mt-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center">
              <PhoneIcon className="w-[16px] h-[16px] text-[#64748B]" />
            </span>

            <input
              id="contactNumber"
              type="tel"
              inputMode="numeric"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={onChange}
              maxLength={10}
              placeholder="e.g. 9876543210"
              className={`${inputStyle} pl-9`}
            />
          </div>

          {errors.contactNumber && <p className="text-red-500 text-sm mt-1">{errors.contactNumber}</p>}
        </div>

        {/* Whatsapp Number — phone icon inside input, digits only, up to 10 */}
        <div className="order-3 md:order-none">
          <label htmlFor="whatsappNumber" className="text-sm font-medium text-[#64748B]">
            <b>Whatsapp Number</b><span className="text-red-500">*</span>
          </label>

          <div className="relative mt-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center">
              <PhoneIcon className="w-[16px] h-[16px] text-[#64748B]" />
            </span>

            <input
              id="whatsappNumber"
              type="tel"
              inputMode="numeric"
              name="whatsappNumber"
              value={formData.whatsappNumber}
              onChange={onChange}
              maxLength={10}
              placeholder="e.g. 9876543210"
              className={`${inputStyle} pl-9`}
              disabled={formData.sameAsContact}
            />
          </div>

          {errors.whatsappNumber && <p className="text-red-500 text-sm mt-1">{errors.whatsappNumber}</p>}

          {/* Same as Contact Number checkbox */}
          <div className="mt-3 flex items-center gap-[10px]">
            <input
              type="checkbox"
              id="sameAsContact"
              checked={formData.sameAsContact}
              onChange={onSameAsContactChange}
              className="w-[16.5px] h-[16.5px] shrink-0 rounded-[5px] border border-[#C3CADB] bg-white accent-[#3B25E0] cursor-pointer"
            />
            <label htmlFor="sameAsContact" className="text-[15px] md:text-[16px] text-[#7A7F8E] cursor-pointer select-none">
              Same as Contact Number
            </label>
          </div>
        </div>

        {/* Date of Birth — custom picker instead of <input type="date">.
            The native picker's year list is drawn by the browser outside the
            page, so its scrollbar couldn't be fixed from here. DobPicker
            renders the year list as a normal scrollable div and flips itself
            above the field when there's no room below. It still emits
            "YYYY-MM-DD" through the same onChange, so validation is unchanged. */}
        <div className="order-1 md:order-none md:col-span-1 md:-mt-8">
          <span className="text-sm font-medium text-[#64748B]">
            <b>Date of Birth</b><span className="text-red-500">*</span>
          </span>

          <div className="mt-1">
            <DobPicker
              name="dob"
              value={formData.dob}
              onChange={onChange}
              min={resolvedDobMin}
              max={resolvedDobMax}
              error={errors.dob}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BasicDetails;