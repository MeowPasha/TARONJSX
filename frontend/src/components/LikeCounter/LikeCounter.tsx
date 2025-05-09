import React, { useState } from "react";

export function LikeCounter() {
  const [likes, setLikes] = useState(0);

  return (
    <div>
      <button onClick={() => setLikes(likes + 1)}>👍 Like</button>
      <button onClick={() => setLikes(likes - 1)}>👎 Dislike</button>
      <span style={{ marginLeft: '8px' }}>{likes} likes</span>
    </div>
  );
}
