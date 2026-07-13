function ProfileCard({ profile }) {
  return (
    <div className="profile-card">
      <img src={profile.image} alt={profile.name} />

      <div className="match-rate">❤️ 96% Match</div>

      <div className="profile-content">
        <div className="profile-main">
          <div>
            <h2>
              {profile.name}, {profile.age}
            </h2>
            <p className="profile-game">🎮 {profile.game}</p>
          </div>

          <span className="rank-badge">🏆 {profile.rank}</span>
        </div>

        <p className="profile-bio">{profile.bio}</p>

        <div className="profile-tags">
          <span>🖥 {profile.platform}</span>
          <span>🎤 VC {profile.vc}</span>
          <span>🌙 {profile.playtime}</span>
          <span>⚡ {profile.style}</span>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;