import { useState, useEffect } from "react";
import styles from "./AddUserForm.module.scss";

function AddUserForm({ user, setUsers, setShowAddForm, focusSearch }) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();

    let tempErrors = {};
    if (!name.trim()) tempErrors.name = "Name is required";
    if (!email.trim()) tempErrors.email = "Email is required";

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length > 0) return;

    const newUser = {
      id: user?.id || Date.now(),
      name,
      email,
      company: { name: user?.company?.name || "Local User" },
    };

    setUsers(newUser);
    setShowAddForm(null);
    focusSearch && focusSearch();
  };

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{user ? "Edit User" : "Add New User"}</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={errors.name ? styles.inputError : ""}
          />
          {errors.name && <p className={styles.errorText}>{errors.name}</p>}
        </div>

        <div className={styles.formGroup}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email ? styles.inputError : ""}
          />
          {errors.email && <p className={styles.errorText}>{errors.email}</p>}
        </div>

        <button type="submit">{user ? "Update User" : "Add User"}</button>
      </form>
    </div>
  );
}

export default AddUserForm;
