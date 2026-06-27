import { Plus } from "lucide-react";

const UploadButton = () => {
    return (
        <button
            className="
                flex
                items-center
                gap-2
                h-12
                px-5
                rounded-xl
                bg-blue-600
                text-white
                font-semibold
                hover:bg-blue-700
                transition-all
            "
        >
            <Plus size={18} />

            Upload Publication
        </button>
    );
};

export default UploadButton;