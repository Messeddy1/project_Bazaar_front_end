/* eslint-disable react/prop-types */

import { useState } from "react";

const UserRoleModal = ({ isOpen, onClose, userId, onRoleChange }) => {
  const [newRole, setNewRole] = useState({
    id: userId,
    role: "user",
  });
  if (!isOpen) return null;
  const handleRoleChange = (event) => {
    const role = event.target.value;
    setNewRole((prev) => ({ ...prev, role: role })); 
    onRoleChange({ id: userId, role: role }); 
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="fixed inset-0 bg-black opacity-50"
        onClick={onClose}
      ></div>
      <div className="p-5 bg-white rounded-lg overflow-hidden shadow-lg z-50 w-11/12 md:w-1/3">
        <h2 className="text-lg font-bold mb-4">Change the Role of user</h2>
        <p className="mb-3 text-gray-600">
          User ID:<span className="font-semibold">{userId}</span>
        </p>
        <select
          name="role"
          className="w-full border rounded px-3 py-2 focus:ring focus:ring-blue-200"
          value={newRole.role}
          onChange={handleRoleChange}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <div className="flex justify-end mt-4">
          <button
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded mr-2"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserRoleModal;
