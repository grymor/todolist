import { useUsers } from "../../../context/UsersContext";
import CardModalUsers from "../../common/modal-users";
import UsersTable from "../../common/users-table";

export default function SubscribePage() {
  const { users , openModalUser } = useUsers();

  return (
    <div className="table-panel">
      <header className="table-panel__header">
        <h2>Users</h2>
        <span className="table-panel__badge">{users.length} users</span>
      </header>

            <button className="btn btn-primary btn-new-card" onClick={openModalUser}>
        New Card
      </button>

      

      <div className="table-panel__scroll">

          <UsersTable />

      </div>

      <CardModalUsers />
    </div>
  );
}
