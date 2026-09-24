import React, { useState } from "react";
import { X, UploadCloud, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import Modal from "../../../../components/Common_ui/Modal/Modal";

export default function ImportCompaniesModal({ isOpen, onClose, onImportSuccess }) {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleImport = () => {
    if (!file) return;
    setIsUploading(true);

    setTimeout(() => {
      setIsUploading(false);
      onImportSuccess(file.name);
      setFile(null);
      onClose();
    }, 1200);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="p-6">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Import Companies</h3>
              <p className="text-xs text-gray-500">Bulk upload company data via CSV or Excel</p>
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

        {/* Drag Drop Area */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleFileDrop}
          className="border-2 border-dashed border-blue-200 hover:border-blue-400 rounded-2xl p-6 bg-blue-50/30 transition text-center cursor-pointer relative"
        >
          <input
            type="file"
            accept=".csv, .xlsx, .xls"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />

          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-xs mx-auto mb-3">
            <UploadCloud className="w-6 h-6" />
          </div>

          {file ? (
            <div className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-800">
              <FileText className="w-4 h-4 text-blue-600" />
              <span>{file.name}</span>
            </div>
          ) : (
            <>
              <p className="text-sm font-semibold text-gray-800">
                Click to upload or drag & drop file
              </p>
              <p className="text-xs text-gray-400 mt-1">Supports CSV, XLSX, XLS (Max 10MB)</p>
            </>
          )}
        </div>

        {/* Sample Template Link */}
        <div className="mt-4 flex items-center justify-between text-xs text-gray-500 bg-gray-50 p-3 rounded-xl">
          <span className="flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-blue-500" />
            Need the correct column structure?
          </span>
          <a
            href="#download-sample"
            onClick={(e) => {
              e.preventDefault();
              alert("Downloading sample CSV template...");
            }}
            className="text-blue-600 font-semibold hover:underline"
          >
            Download Sample CSV
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-5 mt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-800 rounded-xl transition"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!file || isUploading}
            onClick={handleImport}
            className={`px-5 py-2 text-sm font-semibold text-white rounded-xl transition flex items-center gap-2 ${
              !file || isUploading
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-[#2563EB] hover:bg-[#1d4ed8] shadow-xs"
            }`}
          >
            {isUploading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Importing...
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Upload & Import
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}
