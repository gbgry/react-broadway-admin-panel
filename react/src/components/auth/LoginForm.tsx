// export const LoginForm = () => {
//   const LoginFunc = () => {};
//   return (
//     <form action={LoginFunc} className="">
//       <div>
//         <label htmlFor="">Username:</label>
//         <input
//           type="text"
//           name="username"
//           id="username"
//           className=""
//           placeholder="enter ur username..."
//         />
//       </div>

//       <div>
//         <label htmlFor="">password:</label>
//         <input
//           type="password"
//           name="password"
//           id="password"
//           className=""
//           placeholder="enter ur password..."
//         />
//       </div>

//       <div className="">
//         <button>Cancel</button>
//         <button>Login</button>
//       </div>
//     </form>
//   );
// };

import { useState } from "react";
import { FormLabel } from "../ui/typography/form/Label";
import { FormInput } from "../ui/typography/form/Input";
import {
  CancelButton,
  SubmitButton,
} from "../ui/typography/button/FormButtons";

interface ICredentials {
  username: string;
  password: string;
}

export const LoginForm = () => {
  // Data collection
  // const [credentials, setCredentials] = useState<ICredentials>({
  //   username: "test user",
  //   password: "",
  // });
  // Validate
  // submission
  // after submission logic
  // console.log(credentials);
  // setCredentials()  //bring an infinite load of ur component
  // const LoginFunc = () => {};
  return (
    <form className="w-full flex flex-col gap-5">
      <div>
        <FormLabel>User Name:</FormLabel>
        <FormInput name="username" placeholder="enter your username..." />
      </div>

      <div>
        <FormLabel>Password:</FormLabel>
        <FormInput
          type="password"
          name="password"
          placeholder="enter your password..."
        />
      </div>
      <div className="text-xs italic">
        By logging in the platform, I agree to
        <a href="/terms-and-conditions" className="text-teal-700 font-semibold underline">Terms and Conditions</a> and
        <a href="/privacy-policy" className="text-teal-700 font-semibold underline"> Privacy Policy</a> of the company
      </div>

      <div className="flex gap-3">
        <CancelButton>Cancel</CancelButton>
        <SubmitButton>Login</SubmitButton>
      </div>
    </form>
  );
};
