import { useState } from "react";
import { useUsers } from "../../../context/UsersContext";



export default function UsersForm() {
  const { editingUser, saveUser } = useUsers();
  const [email, setEmail] = useState(editingUser?.email ?? "");
  const [name, setName] = useState(editingUser?.name ?? "");


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (!cleanName || !cleanEmail) return;

    saveUser(cleanName, cleanEmail);
  };

  return (
    <form onSubmit={handleSubmit} className="modal-form">
      <input
        type="text"
        placeholder="Name"
        className="modal-title-input"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        className="modal-title-input"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      

      
      <button type="submit" className="btn btn-primary modal-submit">
        {editingUser ? "Apply" : "Add New User"}
      </button>
    </form>
  );
}
