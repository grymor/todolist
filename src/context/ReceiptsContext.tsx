import { ReactNode, useContext, useEffect, useState, createContext } from "react";
import { Receipt } from "../types";

type ReceiptsContextType = {
  isOpen: boolean;
  receipts: Receipt[];
  openModalReceipt: () => void;
  closeModalReceipt: () => void;
  openEditReceipt: (receipt: Receipt) => void;
  saveReceipt: (title: string) => void;
  addReceipt: (title: string) => void;
  updateReceipt: (id: number, title: string) => void;
  deleteReceipt: (id: number) => void;
  editingReceipt: Receipt | null;
};

const ReceiptsContext = createContext<ReceiptsContextType | null>(null);

export function ReceiptsProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const [editingReceipt, setEditingReceipt] = useState<Receipt | null>(null);
  const [receipts, setReceipts] = useState<Receipt[]>(() => {
    try {
      const saved = localStorage.getItem("receipts");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("receipts", JSON.stringify(receipts));
  }, [receipts]);

    const openEditReceipt = (receipt: Receipt) => {
        setEditingReceipt(receipt);
        setIsOpen(true);
      };
      
      const openModalReceipt = () => {
        setIsOpen(true);
        setEditingReceipt(null);
      };
      const closeModalReceipt = () => {
        setIsOpen(false);
        setEditingReceipt(null);
      };
    
  
         const saveReceipt = (title: string) => {
        if (editingReceipt === null) {
          setReceipts((prev) => [...prev, { id: Date.now(), title}]);
        } else {
          setReceipts((prev) =>
            prev.map((Receipt) =>
              Receipt.id === editingReceipt.id ? { ...Receipt, title } : Receipt
            )
          );
        }
        closeModalReceipt();
      };
    
  

  const addReceipt = (title: string) =>
    setReceipts((prev) => [...prev, { id: Date.now(), title }]);

    const updateReceipt = (id: number, title: string) =>
    setReceipts((prev) =>
      prev.map((Receipt) => (Receipt.id === id ? { ...Receipt, title } : Receipt))
    );

  
  const deleteReceipt = (cardId: number) => {
    setReceipts((prevCards) => prevCards.filter((card) => card.id !== cardId));
  };

  return (
    <ReceiptsContext.Provider value={{ isOpen, receipts, closeModalReceipt, openEditReceipt, openModalReceipt, saveReceipt, addReceipt, updateReceipt, deleteReceipt, editingReceipt }}>
      {children}
    </ReceiptsContext.Provider>
  );
}

export function useReceipts() {
  const ctx = useContext(ReceiptsContext);
  if (ctx === null) throw new Error("Receipteceipts має бути всередині <ReceiptsProvider>");
  return ctx;
}