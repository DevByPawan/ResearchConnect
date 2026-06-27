const TechBadge = ({ tech }) => {
    return (
        <span
            className="
                px-3
                py-1
                rounded-full
                bg-blue-50
                text-blue-700
                text-sm
                font-medium
            "
        >
            {tech}
        </span>
    );
};

export default TechBadge;