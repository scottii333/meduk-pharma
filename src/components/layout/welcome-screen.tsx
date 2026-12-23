import Image from "next/image";

import logo from "@/assets/images/logo.svg";

/**
 * The first thing on every full load: the full logo over a drawing line, then the sheet lifts away.
 * All motion is CSS (see `.welcome` in globals.css); it is hidden from assistive tech and inert, and
 * it is gone after under two seconds, with or without JavaScript.
 */
export function WelcomeScreen() {
  return (
    <div aria-hidden="true" inert className="welcome">
      <div>
        <Image
          src={logo}
          alt=""
          loading="eager"
          className="welcome-logo mx-auto h-auto w-32 sm:w-40"
        />
        <span className="welcome-line" />
      </div>
    </div>
  );
}
