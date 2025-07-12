// eslint-disable-next-line react/prop-types
export default function ImageCategory({ className, source, altitude }) {
  return (
    <img
      className={className}
      src={`${import.meta.env.VITE_BACK_END_API}/${source}`}
      alt={altitude}
    />
  );
}
