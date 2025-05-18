import Edit from "../../components/common/Icons/Edit";
import Trash from "../../components/common/Icons/Trash";
import Button from "../../components/ui/Button";
import moment from "moment";
import { useEffect, useState } from "react";
import {
  useDeleteProfileMutation,
  useGetUsersQuery,
  useUpdateUserRoleMutation,
} from "../../store/Api/UserApi";
import { toast } from "react-toastify";
import ModalConfirmation from "../../components/ui/ModalConfirmation";
import UserRoleModal from "../../components/ui/UserRoleModal";

export default function Users() {
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [updateUserRole] = useUpdateUserRoleMutation();
  const [deleteProfile] = useDeleteProfileMutation();
  const { data: allUsers } = useGetUsersQuery(currentPage);
  const [users, setUsers] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);

  useEffect(() => {
    document.title = "Dashboard | Users - BAZAAR";
    if (allUsers) {
      setUsers(allUsers.users.data);
      setLastPage(allUsers.users.last_page);
      setCurrentPage(allUsers.users.current_page);
    }
  }, [allUsers]);

  const openModal = (id) => {
    setSelectedUserId(id);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedUserId(null);
  };
  const handleOpenModal = (userId) => {
    setSelectedUserId(userId);
    setIsRoleModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsRoleModalOpen(false);
    setSelectedUserId(null);
  };
  const handleRoleChange = async (newRole) => {
    try {
    const result =   await updateUserRole({ id: selectedUserId, role:newRole });
    toast.success(result.data.message);
    } catch (error) {
      toast.error("somthing wrong!",error);
    }
  };

  const handleConfirmDelete = async () => {
    if (selectedUserId) {
      try {
        await deleteProfile(selectedUserId);
        closeModal();
        toast.success("User deleted successfully");
      } catch (error) {
        toast.error("somthing wrong!");
      }
    }
    return;
  };

  return (
    <div className="min-h-screen  p-8">
      <div className="max-w-6xl mx-auto bg-blue-100 rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-8 tracking-wide">
          User Management
        </h2>
        <ModalConfirmation
          isOpen={isModalOpen}
          onClose={closeModal}
          onConfirm={handleConfirmDelete}
          name={selectedUserId ? selectedUserId : ""}
        />
        <UserRoleModal
          isOpen={isRoleModalOpen}
          onClose={handleCloseModal}
          userId={selectedUserId}
          onRoleChange={handleRoleChange}
        />
        <div className="overflow-x-auto rounded-lg shadow">
          <table className="min-w-full divide-y divide-blue-300 text-sm text-left text-secondary bg-primary">
            <thead className="bg-primary text-white">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">ID</th>
                <th scope="col" className="px-6 py-4 font-semibold">Name</th>
                <th scope="col" className="px-6 py-4 font-semibold">Email</th>
                <th scope="col" className="px-6 py-4 font-semibold">Role</th>
                <th scope="col" className="px-6 py-4 font-semibold">Created At</th>
                <th scope="col" className="px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users &&
                users.length > 0 &&
                users.map((user, idx) => (
                  <tr
                    key={user.id}
                    className={`${
                      idx % 2 === 0 ? "bg-white" : "bg-primary"
                    } border-b border-s-secondary hover:bg-primary transition`}
                  >
                    <td className="px-6 py-4">{user.id}</td>
                    <td className="px-6 py-4 font-medium">
                      {user.first_name} {user.last_name}
                    </td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4 capitalize">
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                          user.role === "admin"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {moment(user.created_at).format("YYYY-MM-DD HH:mm:ss")}
                    </td>
                    <td className="px-6 py-4 flex items-center space-x-2">
                      <Button
                        onClick={() => handleOpenModal(user.id)}
                        text={<Edit />}
                        className="cursor-pointer bg-gradient-to-r from-green-400 to-green-600 text-white rounded-full text-lg p-2 shadow hover:scale-110 transition"
                        aria-label="Edit User"
                      />
                      <Button
                        onClick={() => openModal(user.id)}
                        text={<Trash />}
                        className="cursor-pointer bg-gradient-to-r from-red-400 to-red-600 text-white rounded-full text-lg p-2 shadow hover:scale-110 transition"
                        aria-label="Delete User"
                      />
                    </td>
                  </tr>
                ))}
              {(!users || users.length === 0) && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex justify-center mt-8 space-x-4">
          <button
            className={`px-5 py-2 rounded-lg font-semibold shadow ${
              currentPage === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-blue-700 text-white hover:bg-blue-800 transition"
            }`}
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="px-6 py-2 rounded-lg bg-blue-200 text-blue-900 font-semibold shadow">
            {currentPage} / {lastPage}
          </span>
          <button
            className={`px-5 py-2 rounded-lg font-semibold shadow ${
              currentPage === lastPage
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-blue-700 text-white hover:bg-blue-800 transition"
            }`}
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === lastPage}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
