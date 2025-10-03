import { useState } from "react";
import { Eye, Trash2, Edit } from "lucide-react";
import { Link } from "react-router-dom";
import { deleteUser } from "../../store/userSlice";
import styles from "./UserList.module.scss";

function UserList({ users, dispatch, setEditUser }) {
  const [deleteUserId, setDeleteUserId] = useState(null);

  const confirmDelete = () => {
    if (deleteUserId) {
      dispatch(deleteUser(deleteUserId));
      setDeleteUserId(null);
    }
  };

  const cancelDelete = () => setDeleteUserId(null);

  if (users.length === 0) return <p>No users found.</p>;

  return (
    <div className={styles.tableContainer}>
      <table className={styles.userTable}>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, index) => (
            <tr key={u.id}>
              <td>{index + 1}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.company?.name}</td>
              <td>
                <Link to={`/user/${u.id}`} className={styles.detailsButton}>
                  <Eye size={16} />
                </Link>
                <button className={styles.editButton} onClick={() => setEditUser(u)}>
                  <Edit size={16} />
                </button>
                <button className={styles.deleteButton} onClick={() => setDeleteUserId(u.id)}>
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {deleteUserId && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h3>Are you sure you want to delete this user?</h3>
            <div className={styles.modalActions}>
              <button className={styles.cancelButton} onClick={cancelDelete}>Cancel</button>
              <button className={styles.confirmButton} onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserList;