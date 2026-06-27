const ProgressBar = ({ progress }) => {
    return (
        <div className="mt-5">

            <div className="flex items-center justify-between mb-2">

                <span className="text-sm font-medium text-slate-600">
                    Progress
                </span>

                <span className="text-sm font-semibold text-blue-600">
                    {progress}%
                </span>

            </div>

            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">

                <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-500"
                    style={{
                        width: `${progress}%`,
                    }}
                />

            </div>

        </div>
    );
};

export default ProgressBar;