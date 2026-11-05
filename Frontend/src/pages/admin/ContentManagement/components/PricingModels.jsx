import { useState } from "react";
import { SquarePen, Eye } from "lucide-react";
import toast from "react-hot-toast";
import EditPriceModal from "./EditPriceModal";

const PRICING_MODELS_DATA = [
    {
        id: 1,
        title: "Internship Program",
        status: "Active",
        description: (
            <>
                Guaranteed 8-week structured<br />
                internship with live industry<br />
                projects .
            </>
        ),
        price: "₹10,000",
        lastUpdated: "Jul 26, 2026",
    },
    {
        id: 2,
        title: "Career Launchpad",
        status: "Active",
        description: (
            <>
                Complete end-to-end fullstack<br />
                engineering bootcamp with<br />
                intensive.
            </>
        ),
        price: "₹1,20,000",
        lastUpdated: "Jul 26, 2026",
    },
    {
        id: 3,
        title: "Career Guidance",
        status: "Active",
        description: (
            <>
                1-on-1 personalize mentorship<br />
                sessions, resume teardowns,<br />
                and career
            </>
        ),
        price: "₹199",
        lastUpdated: "Jul 26, 2026",
    },
    {
        id: 4,
        title: "Job Posting",
        status: "Active",
        description: (
            <>
                Executive hiring and fast-track<br />
                candidate pipeline service for<br />
                premium.
            </>
        ),
        price: "₹2,999",
        lastUpdated: "Jul 26, 2026",
    },
];

const PricingModels = () => {
    const [selectedModelToEdit, setSelectedModelToEdit] = useState(null);
    const [pricingModels, setPricingModels] = useState(() => {
        try {
            const saved = localStorage.getItem("hireshala_pricing_controls");
            if (saved) {
                const parsed = JSON.parse(saved);
                return PRICING_MODELS_DATA.map((item) => {
                    let updatedPrice = item.price;
                    if (item.id === 1 && parsed.internshipProgram?.programAmount) {
                        updatedPrice = `₹${Number(parsed.internshipProgram.programAmount).toLocaleString("en-IN")}`;
                    } else if (item.id === 2 && parsed.corporateLaunchpad?.totalAmount) {
                        updatedPrice = `₹${Number(parsed.corporateLaunchpad.totalAmount).toLocaleString("en-IN")}`;
                    } else if (item.id === 3 && parsed.careerSupport?.plans?.oneMonth?.price) {
                        updatedPrice = `₹${Number(parsed.careerSupport.plans.oneMonth.price).toLocaleString("en-IN")}`;
                    } else if (item.id === 4 && parsed.paidJobPost?.pricePerJob) {
                        updatedPrice = `₹${Number(parsed.paidJobPost.pricePerJob).toLocaleString("en-IN")}`;
                    }
                    return { ...item, price: updatedPrice };
                });
            }
        } catch (e) {
            // fallback
        }
        return PRICING_MODELS_DATA;
    });

    const handleSavePrice = (modelId, newPriceStr) => {
        const numericPrice = Number(String(newPriceStr).replace(/[^\d]/g, "")) || 0;
        const formattedPrice = `₹${numericPrice.toLocaleString("en-IN")}`;
        const todayDate = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

        setPricingModels((prev) =>
            prev.map((item) =>
                item.id === modelId
                    ? { ...item, price: formattedPrice, lastUpdated: todayDate }
                    : item
            )
        );

        // Sync with central hireshala_pricing_controls
        try {
            const saved = localStorage.getItem("hireshala_pricing_controls");
            const pricing = saved ? JSON.parse(saved) : {};
            if (modelId === 1 && pricing.internshipProgram) {
                pricing.internshipProgram.programAmount = numericPrice;
            } else if (modelId === 2 && pricing.corporateLaunchpad) {
                pricing.corporateLaunchpad.totalAmount = numericPrice;
            } else if (modelId === 3 && pricing.careerSupport?.plans?.oneMonth) {
                pricing.careerSupport.plans.oneMonth.price = numericPrice;
            } else if (modelId === 4 && pricing.paidJobPost) {
                pricing.paidJobPost.pricePerJob = numericPrice;
            }
            localStorage.setItem("hireshala_pricing_controls", JSON.stringify(pricing));
        } catch (e) {
            // ignore
        }

        toast.success("Pricing model updated successfully");
    };

    return (
        <div className="bg-white rounded-2xl p-6 sm:px-9 sm:pt-9 sm:pb-12 border border-slate-100 shadow-sm">
            {/* Header */}
            <div>
                <h2
                    style={{
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 700,
                        color: "#00327D",
                    }}
                    className="text-[20px] sm:text-[24px] whitespace-nowrap leading-tight"
                >
                    Pricing Models
                </h2>
                <p
                    className="mt-1 text-xs sm:text-base leading-snug sm:leading-relaxed text-[#434653]"
                    style={{
                        fontFamily: "'Hanken Grotesk', Inter, sans-serif",
                        fontWeight: 400,
                    }}
                >
                    Manage program offerings, pricing tier structures, and<br className="block sm:hidden" />
                    course content.
                </p>
            </div>

            {/* Cards Grid / Mobile Horizontal Scroll (1 Card Full + 1 Card Partial) */}
            <div className="flex lg:grid lg:grid-cols-4 overflow-x-auto lg:overflow-visible gap-3.5 lg:gap-5 mt-6 sm:mt-10 pb-2 lg:pb-0 snap-x snap-mandatory scrollbar-none -mx-2 px-2 sm:mx-0 sm:px-0">
                {pricingModels.map((model) => (
                    <div
                        key={model.id}
                        className="bg-gradient-to-b from-[#BFDBFEB2] to-[#FFFFFF] border border-[#D2E4FC] rounded-[16px] p-4 sm:p-5 w-[76%] min-w-[76%] max-w-[265px] sm:min-w-[280px] lg:min-w-0 lg:max-w-none lg:w-full shrink-0 snap-start flex flex-col justify-between hover:border-[#BCE0FF] transition-all"
                    >
                        <div>
                            {/* Header & Status */}
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="font-bold text-slate-900 text-[15.5px] tracking-tight">{model.title}</h3>
                                <span className="inline-flex items-center gap-1.5 bg-[#DCFCE7] text-[#16A34A] text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]"></span>
                                    {model.status}
                                </span>
                            </div>

                            {/* 3-line Description */}
                            <p className="text-[13.5px] text-[#434653] mt-3.5 leading-[21px] font-normal min-h-[63px]">
                                {model.description}
                            </p>

                            {/* Price Box */}
                            <div className="bg-white border border-[#D4E3FC] rounded-[14px] p-4 mt-4">
                                <span className="text-[11px] font-semibold text-[#8B93A7] tracking-wider uppercase block">
                                    CURRENT PRICE
                                </span>
                                <span className="text-[24px] font-extrabold text-[#003996] mt-1 block tracking-tight">
                                    {model.price}
                                </span>
                            </div>
                        </div>

                        {/* Footer */}
                        <div>
                            <p className="text-[12px] text-[#737784] font-medium mt-4">
                                Last Updated: {model.lastUpdated}
                            </p>
                            <div className="pt-3.5 border-t border-[#D0E2FF] mt-3 flex items-center justify-between">
                                <button
                                    type="button"
                                    onClick={() => setSelectedModelToEdit(model)}
                                    className="text-[#00327D] hover:text-[#002256] font-bold text-[14px] flex items-center gap-2 transition-colors cursor-pointer"
                                >
                                    <SquarePen className="w-4 h-4 text-[#00327D]" />
                                    <span>Edit Price</span>
                                </button>
                                <button type="button" className="text-[#434653] bg-[#434653]/10 hover:bg-[#434653]/20 cursor-pointer transition-colors p-1.5 rounded-full">
                                    <Eye className="w-4 h-4 text-[#434653]" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Price Modal */}
            <EditPriceModal
                isOpen={!!selectedModelToEdit}
                model={selectedModelToEdit}
                onClose={() => setSelectedModelToEdit(null)}
                onSave={handleSavePrice}
            />
        </div>
    );
};

export default PricingModels;
