import type { ReactNode } from "react";

export interface IButtonProps {
  className?: string;
  disabled?: boolean;
  children: ReactNode;
}

export const CancelButton = ({
  className = "",
  disabled = false,
  children,
}: Readonly<IButtonProps>) => {
  return (
    <button
      disabled={disabled}
      type="reset"
      className="p-2 bg-red-800 text-white flex-1 rounded-md cursor-pointer transition hover:scale-90 hover:bg-red-900"
    >
      {children}
    </button>
  );
};

export const SubmitButton = ({
  className = "",
  disabled = false,
  children,
}: Readonly<IButtonProps>) => {
  return (
    <button
      disabled={disabled}
      type="submit"
      className="p-2 bg-emerald-800 text-white flex-1 rounded-md cursor-pointer transition hover:scale-90 hover:bg-emerald-900"
    >
      {children}
    </button>
  );
};
