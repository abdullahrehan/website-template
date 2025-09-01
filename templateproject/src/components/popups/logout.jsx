import Button  from "@/components/ui/Button";
import PopupLayout from "@/components/ui/PopupLayout";

export default function LogoutPopup({ isOpen, onClose, onConfirm }) {
  return (
    <PopupLayout
      isOpen={isOpen}
      onClose={onClose}
      title="Confirm Logout"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="destructive" onClick={onConfirm}>Logout</Button>
        </>
      }
    >
      <p className="text-gray-600">
        Are you sure you want to log out of your account?
      </p>
    </PopupLayout>
  );
}
