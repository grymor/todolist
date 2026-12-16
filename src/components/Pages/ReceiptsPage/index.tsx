import { useReceipts } from "../../../context/ReceiptsContext";
import CardModalReceipts from "../../common/modal-receipt";
import ReceiptTable from "../../common/receipt-table";

export default function ReceiptsPage() {
  const { receipts, openModalReceipt } = useReceipts();

  return (
    <div className="table-panel">
      <header className="table-panel__header">
        <h2>Receipts</h2>
        <span className="table-panel__badge">{receipts.length} receipts</span>
      </header>

      
            <button className="btn btn-primary btn-new-card" onClick={openModalReceipt}>
        New Receipt
      </button>


      <div className="table-panel__scroll">
        <ReceiptTable />
      </div>
      <CardModalReceipts />
    </div>
  );
}
