import { Avatar, Dropdown, Button, type MenuProps } from "antd";
import { ChevronDown, LogOut, User, LogIn } from "lucide-react";
// import { useNavigate } from "react-router-dom";

type PublicHeaderProps = {
  isLoggedIn: boolean;
  onTriggerLogin: () => void;
  onLogout: () => void;
};

const PublicHeader = ({ isLoggedIn, onTriggerLogin, onLogout }: PublicHeaderProps) => {
  // const navigate = useNavigate();

  const userData = {
    name: "LUCKY FAUZI",
    npm: "124111021",
    avatarUrl: "",
  };

  const dropdownItems: MenuProps["items"] = [
    {
      key: "logout",
      danger: true,
      icon: <LogOut size={16} />,
      label: "Log Out",
      onClick: onLogout,
      className: "px-4 py-2 font-medium",
    },
  ];

  return (
    <header className="sticky top-0 z-40 flex h-20 w-full items-center justify-between border-b border-gray-100 bg-white px-8 shadow-sm">
      <div className="flex items-center gap-2">
        <img 
          src="/unibi-logo.png"
          alt="UNIBI Logo" 
          className="h-10 object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>

      {isLoggedIn ? (
        <Dropdown
          menu={{ items: dropdownItems }}
          trigger={["click"]}
          placement="bottomRight"
          arrow={{ pointAtCenter: true }}
        >
          <div className="flex cursor-pointer items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-50">
            <div className="hidden flex-col text-right sm:flex">
              <span className="text-[15px] font-semibold text-[#3A4553]">
                {userData.name}
              </span>
              <span className="text-[13px] text-gray-400">
                {userData.npm}
              </span>
            </div>

            <Avatar
              size={42}
              src={userData.avatarUrl}
              icon={<User size={20} />}
              className="flex items-center justify-center bg-[#E57373] text-white"
            />
            <ChevronDown size={18} className="text-gray-400" />
          </div>
        </Dropdown>
      ) : (
        <Button 
          type="primary"
          size="large"
          icon={<LogIn size={16} />}
          onClick={onTriggerLogin}
          className="rounded-xl bg-[#0D9488] font-medium hover:bg-teal-700"
        >
          Masuk Portal
        </Button>
      )}
    </header>
  );
};

export default PublicHeader;