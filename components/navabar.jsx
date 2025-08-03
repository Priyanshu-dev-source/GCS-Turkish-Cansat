"use client"

import React, {useState} from "react";
import { Download, RefreshCw } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const Navbar = () => {
    const [position, setPosition] = useState("Live")
  return (
    <>
      <div className="w-full h-[40px] bg-gray-900 flex items-center justify-between flex-row">
        <div className="w-[50%] h-full flex items-center gap-10 justify-start pl-5">
          <button className="h-[70%] w-[200px] cursor-pointer hover:bg-purple-800 hover:scale-[102%] transition-all duration-150 bg-purple-900 rounded-sm tracking-wide text-[15px] flex items-center justify-center gap-3 text-white flex-row">
            <Download className="color-white w-5 h-5" />
            Export as CSV
          </button>
          <button className="h-[70%] w-[200px] cursor-pointer hover:bg-blue-800 hover:scale-[102%] transition-all duration-150 bg-blue-900 rounded-sm tracking-wide text-[15px] flex items-center justify-center gap-3 text-white flex-row">
            <RefreshCw className="color-white w-5 h-5" />
            Sync with PC time
          </button>
        </div>
        <div className="w-[50%] h-full flex items-center gap-10 justify-end pr-5 text-black">
          <DropdownMenu>
            <DropdownMenuTrigger className="bg-black text-white h-[30px] tracking-wider" asChild>
              <Button variant="outline">{position}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-black text-white">
              <DropdownMenuLabel className="text-white">Panel Position</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={position}
                onValueChange={setPosition}
              >
                <DropdownMenuRadioItem value="Live" className="text-white">Live</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="Offline" className="text-white">
                  Offline
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="Saved" className="text-white">
                  Saved
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <button className="h-[70%] w-[200px] cursor-pointer hover:bg-purple-800 hover:scale-[102%] transition-all duration-150 bg-purple-900 rounded-sm tracking-wide text-[15px] flex items-center justify-center gap-3 text-white flex-row">
            <Download className="color-white w-5 h-5" />
            Export Graphs
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
