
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
  };
  const handleRoleChange = async (newRole) => {
    try {
      await updateUserRole({ newRole });
      toast.success("Role changed");
    } catch (error) {
      toast.error("somthing wrong!");
      console.error(error);
    }
  };

  const handleConfirmDelete = async () => {
    if (selectedUserId) {
      try {
         await deleteProfile(selectedUserId);
        closeModal();
        toast.success("User deleted successfully");
      } catch (error) {
        toast.error("somthing wrong!")
       
      }
    }
    return;
  };
  return (
    <div className="shadow-md overflow-x-auto h-screen  p-5">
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
      <table className="min-w-full divide-y text-sm text-left text-primary">
        <thead className="text-xs text-third uppercase bg-secondary">
          <tr>
            <th scope="col" className="px-6 py-3">
              ID
            </th>
            <th scope="col" className="px-6 py-3">
              Name
            </th>
            <th scope="col" className="px-6 py-3">
              email
            </th>
            <th scope="col" className="px-6 py-3">
              role
            </th>
            <th scope="col" className="px-6 py-3">
              Created At
            </th>
            <th scope="col" className="px-6 py-3">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users &&
            users.length &&
            users.map((user) => (
              <tr
                key={user.id}
                className="bg-secondary border-b border-gray-200 hover:bg-secondary"
              >
                <td className="px-6 py-4">{user.id} </td>
                <td className="px-6 py-4">
                  {user.first_name} {user.last_name}{" "}
                </td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4"> {user.role}</td>
                <td className="px-6 py-4">
                  {moment(user.created_at).format("YYYY-MM-DD HH:mm:ss")}
                </td>

                <td className="px-6 py-4 flex items-center space-x-1">
                  <Button
                    onClick={() => handleOpenModal(user.id)}
                    text={<Edit />}
                    className={
                      "cursor-pointer bg-green-500 text-secondary rounded-sm text-sm py-1 px-2"
                    }
                  />

                  <Button
                    onClick={() => openModal(user.id)}
                    text={<Trash />}
                    className={
                      "cursor-pointer bg-red-500 text-secondary rounded-sm text-sm py-1 px-2"
                    }
                  />
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      <div className="flex justify-center mt-4 space-x-2">
        <button
          className={`px-4 py-2 border rounded ${
            currentPage === 1
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-500 text-white"
          }`}
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span className="px-4 py-2 border bg-gray-100">
          {currentPage} / {lastPage}
        </span>

        <button
          className={`px-4 py-2 border rounded ${
            currentPage === lastPage
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-500 text-white"
          }`}
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === lastPage}
        >
          Next
        </button>
      </div>
    </div>
  );
}
