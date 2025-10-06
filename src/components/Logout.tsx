import { LogOut } from "@/app/(app)/api/action";

const Logout = () => {
  const deleteUser = async () => {
    await LogOut();
    alert("logged out")
  };

  return (
    <div>
      <button
        onClick={deleteUser}
        className="p-3 text-white rounded-lg w-[100px] bg-red-800 mx-auto font-bold capitalise cursor-pointer"
      >
        Sign out
      </button>
    </div>
  );
};

export default Logout;
