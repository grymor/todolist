import { ReactNode, useContext, useEffect, useState, createContext } from "react";
import { User } from "../types";


type UsersContextType = {
  isOpen: boolean;
  users: User[];
  openModalUser: () => void;
  closeModalUser: () => void;
  openEditUser: (user: User) => void;
  saveUser: (name: string, email: string) => void;
  addUser: (name: string, email: string) => void;
  updateUser: (id: number, name: string, email: string) => void;
  deleteUser: (id: number) => void;
  editingUser: User | null;
};

const UsersContext = createContext<UsersContextType | null>(null);

export function UsersProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem("users");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const openEditUser = (user: User) => {
      setEditingUser(user);
      setIsOpen(true);
    };
    
    const openModalUser = () => {
      setIsOpen(true);
      setEditingUser(null);
    };
    const closeModalUser = () => {
      setIsOpen(false);
      setEditingUser(null);
    };
  

       const saveUser = (name: string, email: string) => {
        if (editingUser === null) {
          setUsers((prev) => [...prev, { id: Date.now(), name, email }]);
        } else {
          setUsers((prev) =>
            prev.map((user) =>
              user.id === editingUser.id ? { ...user, name, email } : user
            )
          );
        }
        closeModalUser();
      };
    
  
  const addUser = (name: string, email: string) =>
    setUsers((prev) => [...prev, { id: Date.now(), name, email }]);

    const updateUser = (id: number, name: string, email: string) =>
    setUsers((prev) =>
      prev.map((User) => (User.id === id ? { ...User, name, email } : User))
    );

  
  const deleteUser = (cardId: number) => {
    setUsers((prevCards) => prevCards.filter((card) => card.id !== cardId));
  };
  

  return (
    <UsersContext.Provider value={{isOpen, users, closeModalUser, openEditUser, openModalUser, saveUser, addUser, updateUser, deleteUser, editingUser }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  const ctx = useContext(UsersContext);
  if (ctx === null) throw new Error("useUsers має бути всередині <UsersProvider>");
  return ctx;
}