import { useEffect, useState }from "react";

const UserForm = ({onSubmit,editingUser,}) => {

  const [formData, setFormData] =useState({ name: "", email: "",});


  // EDIT USER DATA FILL

  useEffect(() => {

    if (editingUser) {

      setFormData({
        name: editingUser.name,
        email: editingUser.email,
      });
    }

  }, [editingUser]);

  // HANDLE INPUT CHANGE

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // HANDLE SUBMIT

  const handleSubmit = (e) => {

    e.preventDefault();

    onSubmit(formData);

    setFormData({
      name: "",
      email: "",
    });
  };

  return (

    <form
      onSubmit={handleSubmit} className="flex flex-col gap-4 w-75"
    >

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        className="
          border
          p-2
          rounded
        "
      />



      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
        className="
          border
          p-2
          rounded
        "
      />



      <button
        type="submit"
        className="
          bg-blue-500
          text-white
          py-2
          rounded
          cursor-pointer
        "
      >

        {
          editingUser
            ? "Update User"
            : "Add User"
        }

      </button>

    </form>
  );
};




export default UserForm;