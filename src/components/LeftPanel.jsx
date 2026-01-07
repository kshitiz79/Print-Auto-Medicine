import React from "react";

/*
Left panel is constant — your logo and the static address block.
Place logo image at public/logo.png
*/
export default function LeftPanel() {
  return (
    <div className=" p-6 bg-white text-left">
      {/* Top note */}
      <div className="text-sm italic ">
        If undelivered please return to:-
      </div>

      {/* Logo */}
      <div className="">
        <img
          src="/logo.png"
          alt="Lucky Medicals Logo"
          className="w-24 h-24 object-contain"
        />
      </div>

      {/* Address Block */}
      <div className="space-y-1 text-sm">
        <div className="font-bold text-lg">LUCKY MEDICALS</div>
        <div>Vidyapati Chowk, Benipatti</div>
        <div>Madhubani, Bihar - 847223 IN</div>
        <div>Ph: +91 9431629533 <br /> </div>
        <div className=" ml-7">06271-295274</div>
        <div>
          E mail: <span className="break-all">luckymedicalsbenipatti@gmail.com</span>
        </div>
      </div>
    </div>
  );
}
