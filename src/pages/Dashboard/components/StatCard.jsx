const StatCard = ({ title, value, change }) => {
    return (
        <div className="
            bg-white
            rounded-2xl
            border
            border-slate-200
            p-8
            shadow-sm
            hover:shadow-md
            transition-all
        ">

            <p className="text-slate-500 text-sm">
                {title}
            </p>

            <h2 className="mt-3 text-4xl font-bold text-slate-900">
                {value}
            </h2>

            <p className="mt-4 text-green-600 font-semibold">
                {change} this month
            </p>

        </div>
    );
};

export default StatCard;