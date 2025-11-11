const Todo = ({ completed, id, title, userId }) => {
  return (
    <div>
      <h2>TITLE: {title}</h2>
      <span className="me-3">TODO ID: {id}</span>
      <span className="me-3">USERID: {userId}</span>
      <span className="me-3">{completed ? 'Resolved' : 'Unresolved'}</span>
    </div>
  );
};

export default Todo;
