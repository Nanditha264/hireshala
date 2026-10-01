import React, { useState } from "react";
import { X, Building2, Globe, Briefcase, Users, CheckCircle, Loader2 } from "lucide-react";
import Modal from "../../../../components/Common_ui/Modal/Modal";

export default function AddCompanyModal({ isOpen, onClose, onAddCompany }) {
  const [formData, setFormData] = useState({
    name: "",
    website: "",
    industry: "Technology",
    recruiters: 1,
    activeJobs: 1,
    applications: 0,
    status: "Verified",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.website.trim()) return;

    setIsSubmitting(true);
    let cleanWebsite = formData.website.trim();
    if (!cleanWebsite.startsWith("http://") && !cleanWebsite.startsWith("https://") && !cleanWebsite.startsWith("www.")) {
      cleanWebsite = "www." + cleanWebsite;
    }

    try {
      await onAddCompany({
        ...formData,
        website: cleanWebsite,
        recruiters: parseInt(formData.recruiters, 10) || 1,
        activeJobs: parseInt(formData.activeJobs, 10) || 0,
        applications: parseInt(formData.applications, 10) || 0,
        lastActivity: "Today",
        logoType: formData.name.toLowerCase(),
      });

      setFormData({
        name: "",
        website: "",
        industry: "Technology",
        recruiters: 1,
        activeJobs: 1,
        applications: 0,
        status: "Verified",
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-lg">
      <div className="p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Add Industry Partner</h3>
              <p className="text-xs text-gray-500">Register a new company partner in the platform</p>
            </div>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">
              Company Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Building2 className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                name="name"
                required
                placeholder="e.g. Google India"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">
              Website URL <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Globe className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                name="website"
                required
                placeholder="www.google.com"
                value={formData.website}
                onChange={handleChange}
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">
                Industry <span className="text-red-500">*</span>
              </label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="Technology">Technology</option>
                <option value="IT Services">IT Services</option>
                <option value="Automotive">Automotive</option>
                <option value="Media & Entertainment">Media & Entertainment</option>
                <option value="FoodTech & Delivery">FoodTech & Delivery</option>
                <option value="E-Commerce">E-Commerce</option>
                <option value="Finance & Banking">Finance & Banking</option>
                <option value="Healthcare">Healthcare</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">
                Verification Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="Verified">Verified</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Recruiters</label>
              <input
                type="number"
                name="recruiters"
                min="1"
                value={formData.recruiters}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Active Jobs</label>
              <input
                type="number"
                name="activeJobs"
                min="0"
                value={formData.activeJobs}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Applications</label>
              <input
                type="number"
                name="applications"
                min="0"
                value={formData.applications}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1d4ed8] rounded-xl transition shadow-xs flex items-center gap-1.5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Adding...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>Add Partner</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
