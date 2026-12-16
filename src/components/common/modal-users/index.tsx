import Modal from "react-modal";
import { useUsers } from "../../../context/UsersContext";
import UsersForm from "../users-form";


export default function CardModalUsers() {
  const { isOpen, closeModalUser, editingUser } = useUsers();
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={closeModalUser}
      className="modal"
      overlayClassName="modal-overlay"
    >
      <button onClick={closeModalUser} className="modal-close" type="button">
        x
      </button>

      <h2 className="modal-heading">{editingUser ? "Edit User" : "New User"}</h2>

      <UsersForm />
    </Modal>
  );
}
