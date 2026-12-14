import { Dropdown, Label, Separator } from "@heroui/react";
import { LogOut, Settings, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

/** Account menu. `children` is the trigger's content (avatar, or avatar + name). */
export default function UserMenu({ children, triggerClassName, placement = "bottom end" }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleAction(key) {
    if (key === "profile") navigate("/profile");
    if (key === "settings") navigate("/settings");
    if (key === "logout") {
      logout();
      navigate("/login", { replace: true });
    }
  }

  return (
    <Dropdown>
      <Dropdown.Trigger aria-label="Open account menu" className={triggerClassName}>
        {children}
      </Dropdown.Trigger>
      <Dropdown.Popover placement={placement} className="min-w-52">
        <Dropdown.Menu onAction={handleAction}>
          <Dropdown.Item id="profile" textValue="Profile">
            <UserRound className="size-4 text-muted" />
            <Label>Profile</Label>
          </Dropdown.Item>
          <Dropdown.Item id="settings" textValue="Settings">
            <Settings className="size-4 text-muted" />
            <Label>Settings</Label>
          </Dropdown.Item>
          <Separator />
          <Dropdown.Item id="logout" textValue="Log out" variant="danger">
            <LogOut className="size-4" />
            <Label>Log out</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
