import type { FormEvent } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { SearchIcon } from "lucide-react";

export function SearchBox() {
  const [_, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  function submitHandler(e: FormEvent) {
    e.preventDefault();
    const formElement = e.currentTarget as HTMLFormElement;
    const formData = new FormData(formElement);
    const query = formData.get("query");
    if (location.pathname.startsWith("/search")) {
      setSearchParams(`q=${query}`);
    } else {
      navigate(`/search?q=${query}`);
    }
  }

  return (
    <form
      className="px-5 flex items-center gap-2 bg-primary-300/50 backdrop-blur-xs rounded-full outline-1 outline-transparent transition-[outline-color] focus-within:outline-primary-600"
      onSubmit={submitHandler}
    >
      <input
        className="w-56 h-11 focus:outline-0 placeholder:text-md placeholder:text-primary-500 placeholder:italic"
        type="text"
        name="query"
        placeholder="search . . ."
      />
      <button type="submit">
        <SearchIcon className="size-5 stroke-primary-600" />
      </button>
    </form>
  );
}
