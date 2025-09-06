import { useState } from "react";

import React from "react";
import CustomBtn from "../../component/CustomBtn";

const Profile = () => {
  const user = {
    name: "John Doe",
    about:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maxime cupiditate corrupti,illum sunt beatae dicta aspernatur vitae, nostrum vel, laborum fugit nihil rem. Quam, nobis mollitia. Numquam tempora earum architecto.",
    age: "30",
    location: "Nigeria, Lagos",
  };

  const [showDetails, setShowDetails] = useState(false);

  const toogle = () => {
    setShowDetails(!showDetails);
  };

  return (
    <div>
      {showDetails && (
        <div>
          <h3>Name: {user.name}</h3>
          <p>About: {user.about} </p>
          <p>Age: {user.age}</p>
          <p>Location: {user.location}</p>
        </div>
      )}
      <div>
        {showDetails ? (
          <CustomBtn btnFunc={toogle}>Show</CustomBtn>
        ) : (
          <CustomBtn btnFunc={toogle}>Hide</CustomBtn>
        )}
      </div>

      <div></div>
    </div>
  );
};

export default Profile;
