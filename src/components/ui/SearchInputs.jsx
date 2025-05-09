/* eslint-disable react/prop-types */
import Shearch from "../common/Icons/Shearch";

export default function SearchInputs({ onChangeInput }) {
  const handalchangSearch = (e) => {
    onChangeInput(e.target.value);
  };
  return (
    <form className="max-w-md mx-auto mb-2">
      <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3 ">
          <Shearch className={"text-dark"} />
        </div>
        <input
          onChange={(e) => handalchangSearch(e)}
          type="search"
          name="search"
          id="default-search"
          className="block outline-0 w-full p-4 ps-10 text-sm text-dark border border-light rounded-lg bg-light"
          placeholder="Search products..."
        />
      </div>
    </form>
  );
}
