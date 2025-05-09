/* eslint-disable react/prop-types */

import { lazy } from "react";


export default function Image({source,altitude,className}) {  
  return (
    <img
    className={className}
    src={`${import.meta.env.VITE_BACK_END_API}/storage/${source}`}
    alt={altitude}
    onLoad={lazy}
  />
  )
}
