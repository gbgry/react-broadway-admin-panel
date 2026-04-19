export const RegisterForm = () => {
  const RegisterFunc = () => {};

  return (
    <form action={RegisterFunc} className="w-full flex flex-col gap-5">
      <div>
        <label className="text-lg font-semibold" htmlFor="username">
          Username:
        </label>
        <input
          type="text"
          name="username"
          id="username"
          className="w-full border border-gray-300 p-2 rounded-md bg-white"
          placeholder="enter ur username..."
        />
      </div>

      <div>
        <label className="text-lg font-semibold" htmlFor="email">
          Email:
        </label>
        <input
          type="email"
          name="email"
          id="email"
          className="w-full border border-gray-300 p-2 rounded-md bg-white"
          placeholder="enter ur email..."
        />
      </div>

      <div>
        <label className="text-lg font-semibold" htmlFor="password">
          Password:
        </label>
        <input
          type="password"
          name="password"
          id="password"
          className="w-full border border-gray-300 p-2 rounded-md bg-white"
          placeholder="enter ur password..."
        />
      </div>

      <div>
        <label className="text-lg font-semibold" htmlFor="confirmPassword">
          Confirm password:
        </label>
        <input
          type="password"
          name="confirmPassword"
          id="confirmPassword"
          className="w-full border border-gray-300 p-2 rounded-md bg-white"
          placeholder="confirm ur password..."
        />
      </div>

      <div className="flex gap-3">
        <button
          type="reset"
          className="p-2 bg-red-800 text-white flex-1 rounded-md cursor-pointer transition hover:scale-90 hover:bg-red-900"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="p-2 bg-teal-800 text-white flex-1 rounded-md cursor-pointer transition hover:scale-90 hover:bg-teal-900"
        >
          Register
        </button>
      </div>
    </form>
  );
};
