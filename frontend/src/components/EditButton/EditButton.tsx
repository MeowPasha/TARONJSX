import { useNavigate } from 'react-router-dom';
import styles from './EditButton.module.css';

interface EditButtonProps {
  locationId: string;
}

export function EditButton({ locationId }: EditButtonProps) {
  const navigate = useNavigate();

  const handleEditClick = () => {
    navigate(`/locations/edit/${locationId}`);
  };

  return (
    <div className={styles.editContainer}>
      <button className={styles.editButton} onClick={handleEditClick}>
        ✏️
      </button>
    </div>
  );
}
