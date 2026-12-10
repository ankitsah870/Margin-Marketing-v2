import { ActionLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[40rem] px-5 py-32 text-center">
      <h1 className="text-[2.5rem] leading-tight">Page not found.</h1>
      <p className="mx-auto mt-5 max-w-[28rem] text-[1.0625rem] text-[#555555]">
        Check the address, or start again from the homepage.
      </p>
      <div className="mt-8 flex justify-center">
        <ActionLink href="/">Go to the homepage</ActionLink>
      </div>
    </div>
  );
}
