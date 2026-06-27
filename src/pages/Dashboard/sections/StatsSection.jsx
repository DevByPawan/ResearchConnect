import StatCard from "../components/StatCard";
import { stats } from "../data/dashboardData";

const StatsSection = () => {
    return (
        <div className="grid grid-cols-4 gap-6">

            {stats.map((item) => (

                <StatCard
                    key={item.id}
                    title={item.title}
                    value={item.value}
                    change={item.change}
                />

            ))}

        </div>
    );
};

export default StatsSection;