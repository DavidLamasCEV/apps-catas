import { useState } from "react";

const UserForm = ({ cleanData, action }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  const onChangeInput = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div>
      <form>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            onChange={(e) => {
              setFormData({
                ...formData,
                [e.target.name]: e.target.value
              })
            }}
            type="text"
            className="form-control"
            id="name"
            placeholder="Enter name"
            name="name"
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            onChange={(e) => {
              onChangeInput(e)
            }}
            className="form-control"
            id="description"
            rows="3"
            placeholder="Enter description"
            name="description"
          ></textarea>
        </div>
        <button onClick={(e) => {
          action(e, formData)
        }} type="submit" className="mt-4 btn btn-primary">Submit</button>
      </form>

      {/* <Button text=" clean Data" action={() => cleanData()} /> */}

      <button onClick={() => cleanData()}>
        clean Data
      </button>
    </div>
  );
};

export default UserForm;
