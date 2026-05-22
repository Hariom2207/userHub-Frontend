import { useEffect, useState }from "react";
import UserForm from"../components/UserForm";
import UserTable from"../components/UserTable";

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../api/userApi";



const Dashboard = () => {

  const [users, setUsers] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [editingUser, setEditingUser] = useState(null);

  // FETCH USERS

  const fetchUsers = async () => {

    const data = await getUsers();

    setUsers(data);
  };


  useEffect(() => {

    fetchUsers();

  }, []);

  // ADD OR UPDATE USER

  const handleSubmit = async ( formData ) => {

    if (editingUser) {

      await updateUser(
        editingUser._id,
        formData
      );

    } else {

      await createUser(formData);
    }

    fetchUsers();

    setShowForm(false);

    setEditingUser(null);
  };

  // DELETE USER

  const handleDelete = async (
    id
  ) => {

    await deleteUser(id);

    fetchUsers();
  };


  // EDIT USER

  const handleEdit = (user) => {

    setEditingUser(user);

    setShowForm(true);
  };


  return (

    <div className="min-h-screen flex flex-col items-center bg-gray-600 pt-20 gap-5" >

      {/* ADD BUTTON */}

      <button onClick={() => setShowForm(true)} className=" bg-red-600 text-white px-5 py-2 rounded-3xl cursor-pointer">
            Add User
      </button>

      {/* FORM */}

      {
        showForm && ( 
        <div className=" border p-5 rounded shadow-md">
         <UserForm
              onSubmit={handleSubmit}
              editingUser={editingUser}
            />
          </div>
        )
      }



      {/* TABLE */}

      <UserTable
        users={users}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </div>
  );
};




export default Dashboard;