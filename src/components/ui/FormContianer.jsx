/* eslint-disable react/prop-types */


export default function FormContianer({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      {children}
    </div>
  )
}