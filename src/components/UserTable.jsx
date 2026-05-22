const UserTable = ({
  users,
  onEdit,
  onDelete,
}) => {

  return (

   <table className="border-collapse shadow-xl bg-white rounded-lg overflow-hidden">

      <thead>

        <tr className="bg-gray-200">

          <th className="px-8 py-4">
            Name
          </th>

          <th className="px-8 py-4">
            Email
          </th>

          <th className="px-8 py-4">
            Actions
          </th>

        </tr>

      </thead>

      <tbody>

        {
          users.map((user) => (

            <tr
              key={user._id}
              className="
                border-b
                text-center
              "
            >

              <td className="px-8 py-4">
                {user.name}
              </td>



              <td className="px-8 py-4">
                {user.email}
              </td>



              <td
                className="
                  px-8
                  py-4
                "
              >

                <div
                  className="
                    flex
                    gap-3
                    justify-center
                  "
                >

                  <button
                    onClick={() =>
                      onEdit(user)
                    }
                    className="
                      bg-yellow-400
                      px-4
                      py-1
                      rounded
                      cursor-pointer
                    "
                  >
                    Edit
                  </button>



                  <button
                    onClick={() =>
                      onDelete(user._id)
                    }
                    className="
                      bg-red-500
                      text-white
                      px-4
                      py-1
                      rounded
                      cursor-pointer
                    "
                  >
                    Delete
                  </button>

                </div>

              </td>

            </tr>
          ))
        }

      </tbody>

    </table>
  );
};




export default UserTable;