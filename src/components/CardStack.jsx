import {
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";

import ProfileCard from "./ProfileCard";

function CardStack({
  currentProfile,
  nextProfile,
  onSwipe,
  swipeDirection,
}) {
  const x = useMotionValue(0);

  const rotate = useTransform(x, [-220, 220], [-16, 16]);
  const scale = useTransform(x, [-220, 0, 220], [0.96, 1, 0.96]);

  const likeOpacity = useTransform(x, [40, 140], [0, 1]);
  const nopeOpacity = useTransform(x, [-140, -40], [1, 0]);

  if (!currentProfile) {
    return (
      <div className="empty-card">
        <h2>カードがありません</h2>
        <p>新しいSquadを準備中です。</p>
      </div>
    );
  }

  const handleDragEnd = (_, info) => {
    if (info.offset.x > 120) {
      onSwipe("like");
      x.set(0);
      return;
    }

    if (info.offset.x < -120) {
      onSwipe("pass");
      x.set(0);
      return;
    }

    x.set(0);
  };

  return (
    <div className="card-stack">
      {nextProfile && (
        <motion.div
          className="back-card"
          initial={{ scale: 0.92, x: 0, y: 26, opacity: 0.55 }}
          animate={{ scale: 0.95, x: 0, y: 22, opacity: 0.75 }}
        >
          <ProfileCard profile={nextProfile} />
        </motion.div>
      )}

      <motion.div
        className="top-card"
        style={{ x, rotate, scale }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
        whileTap={{ scale: 0.98 }}
      >
        <motion.div className="like-label" style={{ opacity: likeOpacity }}>
          LIKE
        </motion.div>

        <motion.div className="nope-label" style={{ opacity: nopeOpacity }}>
          NOPE
        </motion.div>

        <ProfileCard profile={currentProfile} />
      </motion.div>
    </div>
  );
}

export default CardStack;