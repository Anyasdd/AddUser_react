// UserList.jsx
import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ConfirmModal from '../ui/ConfirmModal'; 
import classes from './UserList.module.css';

const UserList = (props) => {
  const [isDeleting, setIsDeleting] = useState(null); 

  const startDeleteHandler = (id) => {
    setIsDeleting(id);
  };

  const confirmDeleteHandler = () => {
    props.onDeleteUser(isDeleting);
    setIsDeleting(null);
  };

  const cancelDeleteHandler = () => {
    setIsDeleting(null);
  };

  return (
    <React.Fragment>
      {isDeleting && (
        <ConfirmModal
          title="Delete User?"
          message="Are you sure you want to delete this user?"
          onConfirm={confirmDeleteHandler}
          onCancel={cancelDeleteHandler}
        />
      )}
      <Card className={classes.users}>
        <ul>
          {props.users.map((user) => (
            <li key={user.id} className={classes.userItem}>
              {user.name} ({user.age} years old)
              <Button onClick={() => startDeleteHandler(user.id)}>Delete</Button>
            </li>
          ))}
        </ul>
      </Card>
    </React.Fragment>
  );
};

export default UserList;