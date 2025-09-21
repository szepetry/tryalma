import Button from "@/components/button/Button";
import Image from "next/image";

export default function Confirmation() {
  return (
    <div className="w-full max-w-xl mx-auto flex flex-col align-middle justify-center items-center text-center min-h-screen">
      <Image
        className="text-center mx-auto pb-4"
        src="/icons/document.png"
        alt="Purple Document"
        width={50}
        height={50}
      />
      <h2 className="text-2xl font-semibold pb-2">Thank You</h2>
      <p>
        Your information was submitted to our team of immigration attorneys.
        Expect an email from <b>hello@alma.ai</b>.
      </p>
      <Button className="mt-5 w-80" variant="primary" href="/assessment">
        Go Back to Homepage
      </Button>
    </div>
  );
}
