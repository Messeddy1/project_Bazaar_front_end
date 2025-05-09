/* eslint-disable react/prop-types */

import Button from "./Button";

const ModalConfirmation = ({ isOpen, onClose, onConfirm, name }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="fixed inset-0 bg-black opacity-50"
        onClick={onClose}
      ></div>
      <div className="bg-white rounded-lg overflow-hidden shadow-lg z-50 w-11/12 md:w-1/3">
        <div className="p-4">
          <h2 className="text-lg font-bold">Confirm Deletion</h2>
          <p className="mt-2">Are you sure you want to delete {name}?</p>
        </div>
        <div className="p-4 border-t flex justify-end">
          <Button
            className="px-4 py-2 bg-gray-300 rounded mr-2"
            text={"Cancel"}
            onClick={onClose}
          />

          <Button
            className="px-4 py-2 bg-red-500 text-white rounded"
            text={"Delete"}
            onClick={onConfirm}
          />
        </div>
      </div>
    </div>
  );
};

export default ModalConfirmation;
