import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./UserDetails.module.scss";

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <p className={styles.loading}>Loading...</p>;

  return (
    <div className={styles.userDetailsPage}>
      <div className={styles.backLink}>
        <Link to="/">← Back to all users</Link>
      </div>

      <div className={styles.card}>
        <div className={styles.sidebar}>
          <div className={styles.avatar}>
            {user.name.charAt(0)}
          </div>
          <h2 className={styles.name}>{user.name}</h2>
          <p className={styles.username}>@{user.username}</p>
        </div>

        <div className={styles.info}>
          <h3>Contact Information</h3>
          <p><span>Email:</span> {user.email}</p>
          <p><span>Phone:</span> {user.phone}</p>
          <p>
            <span>Website: </span>
            <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
              {user.website}
            </a>
          </p>

          <h3 className={styles.addressTitle}>Address</h3>
          <p>{user.address.suite}, {user.address.street}</p>
          <p>{user.address.city}, {user.address.zipcode}</p>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;
