import React from "react";

const IDcard = ({ username, useremail, userphone }) => {
  return (
    <div className="card p-3 mt-4 shadow-sm">
      <h3>User Info</h3>
      <p><strong>Name:</strong> {username}</p>
      <p><strong>Email:</strong> {useremail}</p>
      <p><strong>Phone:</strong> {userphone}</p>
    </div>
  );
};

export default IDcard;
