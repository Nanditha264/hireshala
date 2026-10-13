import { ConfirmationModal } from "../../../common";

const DeleteJobModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Delete Job",
  message = "Are you sure you want to delete this listing?",
  itemName,
}) => {
  return (
    <ConfirmationModal
      isOpen={isOpen}
      type="delete"
      title={title}
      message={message}
      itemName={itemName}
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
};

export default DeleteJobModal;
