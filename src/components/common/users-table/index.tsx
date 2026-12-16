import { useState } from "react";
import { useUsers } from "../../../context/UsersContext";
import { User } from "../../../types";
import ConfirmModal from "../confirm-modal";

export default function UsersTable() {
  const { users, deleteUser, openEditUser } = useUsers();
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td>{index + 1}</td>

              <td>{user.name}</td>

              <td>{user.email}</td>
              <td>
                <button
                  type="button"
                  className="table-panel__action"
                  onClick={() => openEditUser(user)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="table-panel__action table-panel__action--danger"
                  onClick={() => setUserToDelete(user)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          <ConfirmModal
            isOpen={userToDelete !== null}
            message={`Delete "${userToDelete?.name}"?`}
            onConfirm={() => {
              if (userToDelete) deleteUser(userToDelete.id);
              setUserToDelete(null);
            }}
            onCancel={() => setUserToDelete(null)}
          />
        </tbody>
      </table>
    </>
  );
}
