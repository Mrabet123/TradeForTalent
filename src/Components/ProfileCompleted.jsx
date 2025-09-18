// ProfileCompleted.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircleOutline } from "@mui/icons-material";
import styles from "./SignupSuccess.module.css"; // vous pouvez renommer ce fichier si vous voulez

const ProfileCompleted = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/Subscription");
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className={styles.signupSuccessContainer}>
      <div className={styles.contentWrapper}>
        <CheckCircleOutline className={styles.successIcon} />
        <h1 className={styles.fadeIn}>Profil Complété !</h1>
        <p className={styles.message}>
          Toutes vos informations ont bien été enregistrées.
        </p>
        <p className={styles.redirectMessage}>
          Vous allez être redirigé vers votre page de profil…
        </p>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} />
        </div>
        <button
          className={styles.manualButton}
          onClick={() => navigate("/Subscription")}
        >
          Accéder à mon profil
        </button>
      </div>
    </div>
  );
};

export default ProfileCompleted;
