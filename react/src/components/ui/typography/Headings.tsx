import type { ReactNode } from "react";
import style from "./headings.module.css";

type IHeadingProps = {
  pageTitle?: string;
  children?: ReactNode;
  className?: string;
};

export const Heading = (props: Readonly<IHeadingProps>) => {
  return (
    <h1 className={`${style.heading} ${props.className}`}>
      {/* {props.pageTitle}
      {props.children} */}
      {props.children || props.pageTitle}
    </h1>
  );
};

//COMPONS 

//A(PROPS)=> B(A PROPS FORWARD C)=> C(FORWARD D)=> D(FORWARD E)=> E(FROM A)
//PROPS DRILLING-> hook(ref,context)

export const SubHeading = ({className = "text-xl text-center font-semibold italic", ...props}: Readonly<IHeadingProps>) => {
  return (
    <p
      className={`${className}`}
    >
      {props.children}
    </p>
  );
};

//state and props kk garna milxa kk garna mildaina
//state ko limitation k ho prop ko limitation k ho(documentation)