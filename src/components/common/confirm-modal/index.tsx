import Modal from "react-modal";

interface ConfirmModalProps {
  isOpen: boolean;
  message: string;
  confirmText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({ isOpen, confirmText = "Delete", message, onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onCancel}
      className="modal-confirm-delete"
      overlayClassName="modal-overlay"
    >
      <p>{message}</p>
      <div className="buttons">
      <button type="button" onClick={onCancel}>Cancel</button>
        <button type="button" onClick={onConfirm}>{confirmText}</button>
        </div>
    </Modal>
  );
}