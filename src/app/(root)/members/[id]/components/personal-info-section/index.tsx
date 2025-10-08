import { UserInfo } from "@/types";
import { Avatar } from "../Avatar";
import { InfoRow } from "../info-row";

interface PersonalInfoSectionProps {
  userInfo: UserInfo;
  onEditEmail?: () => void;
}

export const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({
  userInfo,
  onEditEmail,
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Personal information
      </h2>

      <div className="flex items-center gap-4 mb-6">
        <Avatar initials={userInfo.initials} />
        <h3 className="text-xl font-semibold text-gray-900">{userInfo.name}</h3>
      </div>

      <div className="space-y-1">
        <InfoRow
          label="Email"
          value={userInfo.email}
          hasEdit
          onEdit={onEditEmail}
        />
        <InfoRow label="User type" value={userInfo.userType} />
        <InfoRow label="Usage" value={userInfo.usage} />
        <InfoRow label="Member since" value={userInfo.memberSince} />
      </div>
    </div>
  );
};
