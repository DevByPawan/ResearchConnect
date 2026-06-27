const ActivityCard = ({ title, description, time }) => {
    return (
        <div className="flex items-start justify-between py-4 border-b border-slate-100 last:border-none">
            <div>
                <h3 className="font-semibold text-slate-800">
                    {title}
                </h3>

                <p className="text-slate-500 text-sm mt-1">
                    {description}
                </p>
            </div>

            <span className="text-sm text-slate-400 whitespace-nowrap ml-6">
                {time}
            </span>
        </div>
    );
};

export default ActivityCard;