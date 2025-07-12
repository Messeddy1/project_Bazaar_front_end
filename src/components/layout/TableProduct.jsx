/* eslint-disable react/prop-types */
import moment from "moment";
import { Link } from "react-router-dom";
import Edit from "../common/Icons/Edit";
import Button from "../ui/Button";
import Trash from "../common/Icons/Trash";
// import { useState } from "react";

export default function TableProduct({products=[],openModal,currentPage,lastPage,setCurrentPage }) {

    const handleEdit = (id) => {
        openModal(id);
    };

  return (
    <div className="overflow-auto">
    <table className="min-w-full divide-y  text-sm text-center text-primary">
      <thead className="text-xs text-third uppercase bg-secondary">
        <tr>
          <th scope="col" className="px-6 py-3">
            #
          </th>
          <th scope="col" className="px-6 py-3">
            Product
          </th>
          <th scope="col" className="px-6 py-3">
            Price
          </th>
          <th scope="col" className="px-6 py-3">
            Price_After_dicount
          </th>
          <th scope="col" className="px-6 py-3">
            Discount
          </th>
          <th scope="col" className="px-6 py-3">
            Quantity
          </th>
          <th scope="col" className="px-6 py-3">
            Photo
          </th>
          <th scope="col" className="px-6 py-3">
            Category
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
        {products &&
          products.length > 0 &&
          products.map((product) => (
            <tr
              key={product.id}
              className="bg-white border-b border-primary text-secondary hover:text-white shadow-2xl hover:bg-secondary"
            >
              <td className="px-6 py-4">{product.id}</td>
              <td className="px-6 py-4">{product.name}</td>
              <td className="px-6 py-4">{product.price} MAD</td>
              <td className="px-6 py-4">
                {product.price_after_discount} MAD
              </td>
              <td className="px-6 py-4">{product.discount === null ? "0" : product.discount } %</td>
              <td className="px-6 py-4">{product.quantity}</td>
              <td className="px-6 py-4">
                <Link
                  to={`/dashboard/product/images/${product.id}`}
                  className="py-1 rounded-sm text-xs px-4 bg-primary text-secondary"
                >
                  View Images
                </Link>
              </td>
              <td className="px-6 py-4">{product?.category?.name}</td>
              <td className="px-6 py-4">
                {moment(product.created_at).format("YYYY-MM-DD HH:mm:ss")}
              </td>
              <td className="px-6 py-4 flex items-center">
                <Link
                  to={`/dashboard/product/edit/${product.id}`}
                  className="me-1 cursor-pointer bg-green-500 text-secondary rounded-sm text-sm py-1 px-2"
                >
                  <Edit />
                </Link>
                <Button
                  onClick={() => handleEdit(product.id)}
                  text={<Trash />}
                  className="cursor-pointer bg-red-500 text-secondary rounded-sm text-sm py-1 px-2"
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
  )
}
