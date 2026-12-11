import { MailIcon, PhoneIcon, SmartphoneIcon } from "lucide-react";
import Image from "next/image";

export default function TopHeader() {
  return (
    <div className="border-secondary border-b-4 pr-large">
      <div className="w-[90vw] max-w-300 md:w-[80vw] mx-auto p-small flex justify-between">
        <div className="flex gap-small items-center">
          <Image
            src="/logo-hortyde-dec.webp"
            width={120}
            height={120}
            alt="company Logo"
            className="border-secondary border-r-2 pr-xsmall md:pr-large"
          />
          <h1 className="font-bold text-4xl">Hortyde Group</h1>
        </div>
        <div className="hidden md:block md:text-sm md:font-semibold md:border-l-2 md:border-secondary md:pl-small">
          <div className="flex gap-xsmall">
            <MailIcon className="size-4 text-secondary" />
            <p>info.hortyde@was-groups.com</p>
          </div>
          <div className="flex gap-xsmall">
            <PhoneIcon className="size-4 text-secondary" />
            <p>+225 27 22 59 68 34</p>
          </div>
          <div className="flex gap-xsmall">
            <PhoneIcon className="size-4 text-secondary" />
            <p>+225 21 50 00 06 83</p>
          </div>
          <div className="flex gap-xsmall">
            <SmartphoneIcon className="size-4 text-secondary" />
            <p>+225 05 46 82 07 07</p>
          </div>
          <div className="flex gap-xsmall">
            <SmartphoneIcon className="size-4 text-secondary" />
            <p>+225 01 53 67 97 93</p>
          </div>
        </div>
      </div>
    </div>
  );
}
