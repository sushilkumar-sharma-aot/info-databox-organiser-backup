import { MemberSettings } from "./member-settings.tsx";
import { CompanyDetails } from "./company-details";

const SettingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <MemberSettings />
        <CompanyDetails />
      </div>
    </div>
  );
};

export default SettingPage;