/* eslint-disable react/prop-types */

export default function CartShoping({className,number}) {
  return (
    <div className="relative inline-block">
    <i className={`fa-solid fa-cart-shopping ${className}`}></i>
    {number > 0 && (
      <span className="absolute -top-1 left-0 transform translate-x-1/2 -translate-y-1/2 py-0 px-1 text-xs rounded-full bg-primary text-secondary">
        {number}
      </span>
    )}
  </div>
  
  )
}
