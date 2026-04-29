import { Link } from "react-router-dom";
import { Heading, SubHeading } from "../../components/ui/typography/Headings";

export const NotFoundComponent = ({
  title = "404",
  subtitle = "Page Not Found",
  message = "The page you are looking for doesn't exist or has been moved.",
  showButton = true,
}) => {
  return (
    <div className="text-center">
      <Heading className="text-6xl font-bold text-emerald-950">
        {title}
      </Heading>

      <SubHeading className="text-2xl mt-4 text-emerald-600">
        {subtitle}
      </SubHeading>

      <p className="mt-6 text-gray-600">{message}</p>

      {showButton && (
        <Link
          to="/"
          className="mt-8 inline-block px-6 py-3 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition"
        >
          Go Back Home
        </Link>
      )}
    </div>
  );
};
export default function NotFound() {
  return (
    <section className="w-full flex h-screen bg-gray-100 items-center justify-center">
      <NotFoundComponent />
    </section>
  );
}