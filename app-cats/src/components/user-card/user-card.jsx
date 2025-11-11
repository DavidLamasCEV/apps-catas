import { useState } from 'react';
import Button from './../button/button'
import './user-card.css'

const UserCard = ({ imgSrc, name, description, deleteAction }) => {
  const [color, setColor] = useState('dark');
  const printUser = (user) => {
    console.log(user)
  }
  const changeColor = () => {
    setColor(color === 'dark' ? 'warning' : 'dark')
  }

  return (
    <div className="user-card col-xl-3 col-lg-3 col-sm-4 col-6">
      <div
        onClick={deleteAction}
        className="del-button text-danger"
      >
        X
      </div>
      <div
        onClick={changeColor}
        className={`fav-button text-${color}`}
      >
        ☆
      </div>

      <img src={imgSrc} />
      <div>
        <h1>{name}</h1>
        <p>{description}</p>
        <Button
          type="primary"
          text="Ver perfil"
          action={() => {
            printUser(name)
          }}
        />
      </div>
    </div>
  );
};

export default UserCard;
