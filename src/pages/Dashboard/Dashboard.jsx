import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "./components/SectionTitle";
import StatsSection from "./sections/StatsSection";
import WelcomeCard from "./components/WelcomeCard";
import RecentPublicationsSection from "./sections/RecentPublicationsSection";
import ActivitySection from "./sections/ActivitySection";


const Dashboard = () => {
    return (
        <MainLayout>

            <div className="w-full px-10 py-8">

                <SectionTitle
                    title="Dashboard"
                    subtitle="Welcome back! Here's your research overview."
                />
                <WelcomeCard />
                <div className="mt-8">
                    <StatsSection />
                </div>
                <div className="grid grid-cols-3 gap-8 mt-10">

                    <div className="col-span-2">
                        <RecentPublicationsSection />
                    </div>

                    <div>
                        <ActivitySection />
                    </div>

                </div>

            </div>

        </MainLayout>
    );
};

export default Dashboard;