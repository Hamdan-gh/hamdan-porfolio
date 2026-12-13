import React from "react";
import "./Profile.scss";
import { greeting, isHireable } from "../../portfolio";

const Profile = () => {
  return (
    <div className="profile-card-wrapper">
      <div className="profile-card">
        <div className="profile-image">
          <img
            src={require("../../assets/images/hamdan_profile.jpg")}
            alt={greeting.username}
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                greeting.username
              )}&background=6c63ff&color=fff&size=150&bold=true`;
            }}
          />
          {isHireable && <span className="status-badge">Available for Work</span>}
        </div>
        <h3 className="profile-name">{greeting.username}</h3>
        <p className="profile-title">{greeting.subTitle}</p>
      </div>
    </div>
  );
};

export default Profile;
