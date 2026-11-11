import { useState } from "react";
import { X, Save } from "lucide-react";

const EditPriceModal = ({ isOpen, onClose, model, onSave }) => {
    const [prevModel, setPrevModel] = useState(model);
    const [priceValue, setPriceValue] = useState(() =>
        model?.price ? String(model.price).replace("₹", "").trim() : ""
    );

    if (model !== prevModel) {
        setPrevModel(model);
        setPriceValue(model?.price ? String(model.price).replace("₹", "").trim() : "");
    }

    if (!isOpen || !model) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSave) {
            onSave(model.id, priceValue);
        }
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
            {/* Modal Container */}
            <div className="bg-white w-full max-w-[480px] rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">

                {/* Header */}
                <div className="flex items-center justify-between p-6 pb-4">
                    <h3 className="font-bold text-slate-900 text-xl tracking-tight">
                        Edit Price
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-8 h-8 rounded-lg border border-slate-200/80 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Modal Form Body */}
                <form onSubmit={handleSubmit} className="p-6 pt-2 space-y-4">

                    {/* Current Price Outer Card */}
                    <div className="border border-slate-200/80 bg-white rounded-2xl p-5">
                        <label htmlFor="edit-price-value-input" className="text-[11px] font-bold text-[#8B93A7] tracking-wider uppercase block mb-2.5">
                            CURRENT PRICE
                        </label>

                        {/* Input Box */}
                        <div className="border-2 border-blue-500 rounded-xl p-3.5 px-4 flex items-center gap-3 bg-white shadow-2xs focus-within:ring-4 focus-within:ring-blue-500/15 transition-all">
                            <span className="text-2xl font-extrabold text-[#003996] select-none">
                                ₹
                            </span>
                            <input
                                id="edit-price-value-input"
                                type="text"
                                value={priceValue}
                                onChange={(e) => setPriceValue(e.target.value)}
                                placeholder="10,000"
                                className="w-full text-2xl font-bold text-[#003996] bg-transparent outline-none border-none p-0 focus:ring-0 tracking-tight"
                            />
                        </div>
                    </div>

                    {/* Soft Blue Helper Note */}
                    <div className="bg-[#F4F8FF] border border-[#D4E4FC] rounded-xl p-4 text-slate-500 text-sm font-normal">
                        Enter the new price for this item.
                    </div>

                    {/* Last Updated info */}
                    <p className="text-xs text-[#737784] font-medium pt-1">
                        Last Updated: {model.lastUpdated || "Jul 26, 2026"}
                    </p>

                    {/* Footer Actions */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3 mt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="border border-slate-200 text-slate-700 font-bold text-sm px-6 py-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer shadow-2xs"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-[#1A56DB] hover:bg-[#1544a4] text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs flex items-center gap-2"
                        >
                            <Save className="w-4 h-4" />
                            <span>Save</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditPriceModal;
