import { LoginForm } from "../../components/auth/LoginForm";
import { Heading, SubHeading } from "../../components/ui/typography/Headings";
import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <section className="w-full flex h-screen bg-gray-100">
      <div className="w-1/3 flex items-center justify-center bg-emerald-950 text-white">
        <div className="flex flex-col gap-5 mx-8 justify-center items-center ">
          <Heading pageTitle={"Login Page"}>I am login page</Heading>
          <SubHeading className="text-center">
            {"Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste " +
            "eveniet architecto beatae ut sit nemo, dolore magni exercitationem, " +
            "blanditiis rem quisquam, voluptates ipsum voluptas doloribus ullam " +
            "iusto soluta consequuntur doloremque."}
          </SubHeading>

          <p className="text-center text-xl font-semibold italic">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste
            eveniet architecto beatae ut sit nemo, dolore magni exercitationem,
            blanditiis rem quisquam, voluptates ipsum voluptas doloribus ullam
            iusto soluta consequuntur doloremque.
          </p>
        </div>
      </div>

      <div className="w-2/3 flex items-center justify-center">
        <div className="w-2/4 p-5 bg-emerald-800/5 rounded-md shadow flex flex-col items-center gap-5">
         <div className="flex flex-col gap-2">
          <Heading className="font-semibold text-center">
            <em>Sign In</em>
          </Heading>
          <SubHeading className="text-md text-emerald-600 italic">
            Fill this with your correct username and password
          </SubHeading>
         </div>
          
          <LoginForm />
          
          <span className="text-center text-2xl font-semibold text-emerald-950 text-shadow-lg">
            - OR -
          </span>
        
          <Link
            to="/register"
            className="transition hover:scale-98 hover:underline hover:bg-gray-200 rounded-full"
          >
            Don't have an account?
          </Link>
        </div>
      </div>
    </section>
  );
}
