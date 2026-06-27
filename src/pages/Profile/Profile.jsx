import MainLayout from "../../layouts/MainLayout";

import ProfileHero from "./components/ProfileHero";
import StatsGrid from "./components/StatsGrid";
import AboutCard from "./components/AboutCard";
import ResearchInterestCard from "./components/ResearchInterestCard";
import ContactCard from "./components/ContactCard";
import PublicationsPreview from "./components/PublicationsPreview";

const Profile = () => {
    return (
        <MainLayout>

            <div className="max-w-7xl mx-auto px-10 py-8">

                <ProfileHero />

                <StatsGrid />

                <div className="grid grid-cols-3 gap-8 mt-8">

                    <div className="col-span-2 space-y-8">

                        <AboutCard />

                        <PublicationsPreview />

                    </div>

                    <div className="space-y-8">

                        <ResearchInterestCard />

                        <ContactCard />

                    </div>

                </div>
            </div>

        </MainLayout>
    );
};

export default Profile;