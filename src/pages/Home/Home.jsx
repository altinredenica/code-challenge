import { useEffect, useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setUsers, addUser, updateUser } from "../../store/userSlice";
import { Search, Plus, SortAsc, X } from "lucide-react";
import UserList from "../../components/UserList/UserList";
import AddUserForm from "../../components/AddUserForm/AddUserForm";
import styles from "./Home.module.scss";

function Home() {
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");
  const searchInputRef = useRef(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => dispatch(setUsers(data)));
  }, [dispatch]);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();
    if (nameA < nameB) return sortOrder === "asc" ? -1 : 1;
    if (nameA > nameB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const toggleSortOrder = () => setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));

  return (
    <div className={styles.container}>
      <h1>User Management App</h1>

      <div className={styles.searchAddUser}>
        <div className={styles.searchWrapper}>
          <Search className={styles.searchIcon} size={18} />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.addButtonWrapper}>
          <button
            className={styles.addUserButton}
            onClick={() => { setShowAddForm(true); setEditUser(null); }}
          >
            <Plus size={16} style={{ marginRight: "6px" }} />
            Add User
          </button>
        </div>
      </div>

      {showAddForm && !editUser && (
        <div className={styles.modalOverlay} onClick={() => setShowAddForm(false)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setShowAddForm(false)}><X /></button>
            <AddUserForm
              setUsers={(newUser) => dispatch(addUser(newUser))}
              setShowAddForm={setShowAddForm}
              focusSearch={() => searchInputRef.current?.focus()}
            />
          </div>
        </div>
      )}

      {editUser && (
        <div className={styles.modalOverlay} onClick={() => setEditUser(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setEditUser(null)}><X /></button>
            <AddUserForm
              user={editUser}
              setUsers={(updatedUser) => dispatch(updateUser(updatedUser))}
              setShowAddForm={setEditUser}
              focusSearch={() => searchInputRef.current?.focus()}
            />
          </div>
        </div>
      )}

      <div className={styles.sortControls}>
        <span><SortAsc /></span>
        <button
          className={`${styles.sortButton} ${styles.activeSort}`}
          onClick={toggleSortOrder}
        >
          Name {sortOrder === "asc" ? "▲" : "▼"}
        </button>
      </div>

      <UserList users={sorted} dispatch={dispatch} setEditUser={setEditUser} />
    </div>
  );
}

export default Home;
