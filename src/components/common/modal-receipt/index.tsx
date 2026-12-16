import Modal from "react-modal";
import { useReceipts } from "../../../context/ReceiptsContext";
import ReceiptForm from "../receipt-form";


export default function CardModalReceipts() {
  const { isOpen, closeModalReceipt, editingReceipt } = useReceipts();
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={closeModalReceipt}
      className="modal"
      overlayClassName="modal-overlay"
    >
      <button onClick={closeModalReceipt} className="modal-close" type="button">
        x
      </button>

      <h2 className="modal-heading">{editingReceipt ? "Edit Receipt" : "New Receipt"}</h2>

      <ReceiptForm />
    </Modal>
  );
}