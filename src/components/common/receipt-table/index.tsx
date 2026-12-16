import { useState } from "react";
import { Receipt } from "../../../types";
import { useReceipts } from "../../../context/ReceiptsContext";
import ConfirmModal from "../confirm-modal";

export default function ReceiptTable() {
  const { receipts, openEditReceipt, deleteReceipt } = useReceipts();
  const [receiptToDelete, setReceiptToDelete] = useState<Receipt | null>(null);

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Receipt</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {receipts.map((user, index) => (
            <tr key={user.id}>
              <td>{index + 1}</td>

              <td>{user.title}</td>

              <td>
                <button
                  type="button"
                  className="table-panel__action"
                  onClick={() => openEditReceipt(user)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="table-panel__action table-panel__action--danger"
                  onClick={() => setReceiptToDelete(user)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          <ConfirmModal
            isOpen={receiptToDelete !== null}
            message={`Delete "${receiptToDelete?.title}"?`}
            onConfirm={() => {
              if (receiptToDelete) deleteReceipt(receiptToDelete.id);
              setReceiptToDelete(null);
            }}
            onCancel={() => setReceiptToDelete(null)}
          />
        </tbody>
      </table>
    </>
  );
}
