// eslint-disable-next-line react/prop-types
export default function ImageCategory({ className, source, altitude }) {
  return <img className={className} src={source} alt={altitude} />;
}
