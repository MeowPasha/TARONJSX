import { useState } from 'react';
import styles from './LikeCounter.module.css';

export function LikeCounter() {
  const [likes, setLikes] = useState(0);

  return (
    <div className={styles.likeContainer}>
      <button className={styles.likeButton} onClick={() => setLikes(likes + 1)}>👍 Like</button>
      <button className={styles.dislikeButton} onClick={() => setLikes(likes - 1)}>👎 Dislike</button>
      <span className={styles.likeCount}>{likes} likes</span>
    </div >
  );
}
