import React, { useState } from 'react';

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter((w) => w.length > 1)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

export default function ThinkerPortrait({ thinker, size = 'md' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!thinker) return null;

  if (!thinker.portrait || imgFailed) {
    return (
      <div
        className={`thinker-portrait-fallback size-${size}`}
        aria-label={thinker.name}
        title={thinker.name}
      >
        <span>{getInitials(thinker.name)}</span>
      </div>
    );
  }

  return (
    <div className={`thinker-portrait-frame size-${size}`}>
      <img
        src={thinker.portrait}
        alt={`${thinker.name} portresi`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
      />
    </div>
  );
}
