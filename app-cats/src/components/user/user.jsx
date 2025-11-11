const User = ({ id, email, phone, name }) => {
  return (
    <div className="card my-3 p-3">
      <h2>ID: {id}</h2>
      <h3>Email: {email}</h3>
      <h3>Phone: {phone}</h3>
      <h3>Name: {name}</h3>
    </div>
  )
}

export default User
