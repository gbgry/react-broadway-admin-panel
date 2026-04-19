import type { HTMLInputTypeAttribute } from "react";

export interface IFormInputProps {
  type?: HTMLInputTypeAttribute;
  name: string;
  placeholder?: string;
}

// export const FormInput = ({
//   type = "text",
//   name,
//   placeholder = "Enter your value...",
// }: Readonly<IFormInputProps>) => {
//   return (
//     <>
//       <input
//         type={type}
//         name={name}
//         id={name}
//         className="w-full border border-gray-300 p-2 rounded-md bg-white"
//         placeholder={placeholder}
//       />
//     </>
//   );
// };


// or
export const FormInput = (props: Readonly<IFormInputProps>) => {
  return (
    <>
      <input
        type={props.type}
        name={props.name}
        id={props.name}
        className="w-full border border-gray-300 p-2 rounded-md bg-white"
        placeholder={props.placeholder ?? 'Enter your value...'}
      />
    </>
  );
};
