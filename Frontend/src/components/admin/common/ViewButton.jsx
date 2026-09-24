const ViewButton = ({ onClick }) => {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-white px-6 py-1.5 rounded-md text-xs font-medium transition-colors hover:opacity-90 min-w-[76px] cursor-pointer shadow-xs"
        style={{ background: 'linear-gradient(90deg, #1A56DB 0%, #0E2E75 100%)' }}      >
        View
      </button>
    );
  };
  
  export default ViewButton;