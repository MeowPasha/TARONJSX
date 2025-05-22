import { useState } from "react";
import "./LikeCounter.css";

export function LikeCounter() {
  const [likes, setLikes] = useState(0);

  return (
    <div className="like-container">
      <button className="like-button" onClick={() => setLikes(likes + 1)}>👍 Like</button>
      <button className="dislike-button" onClick={() => setLikes(likes - 1)}>👎 Dislike</button>
      <span className="like-count">{likes} likes</span>
    </div>
  );
}
