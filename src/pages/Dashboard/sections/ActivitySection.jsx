import ActivityCard from "../components/ActivityCard";
import { activities } from "../data/activityData";

const ActivitySection = () => {
    return (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6">

            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                    Recent Activity
                </h2>

                <p className="text-slate-500 mt-1">
                    Your latest research updates.
                </p>
            </div>

            {activities.map((activity) => (
                <ActivityCard
                    key={activity.id}
                    title={activity.title}
                    description={activity.description}
                    time={activity.time}
                />
            ))}

        </div>
    );
};

export default ActivitySection;