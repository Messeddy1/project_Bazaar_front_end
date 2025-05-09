/* eslint-disable react/prop-types */


export default function Button({text,type , onClick ,className="cursor-pointer text-secondary rounded-lg  bg-primary py-2 px-4"}) {
  return (
    <button className={className} type={type}  onClick={onClick}>
      {text}
    </button>
  )
}
