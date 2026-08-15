import React from "react";
import Search from "./Search";
import Image from "next/image";
import { PhoneCall, User, Heart, ShoppingCart } from "@deemlol/next-icons"
import Nav from "./Nav";

function Header() {
    return (
        <>
            <div className="flex h-11 items-center bg-[#20533B] text-white px-5">
                <p className="text-[16px] font-normal">We deliver just with in Los Angeles, and NO SHIPPING to any other place</p>
            </div>
            <div className="grid h-[100px] grid-cols-[21%_12%_45%_22%] bg-[#61CE70] text-white items-center px-5">
                <div className="basis-2xs"><Image src="https://mediumvioletred-snake-578278.hostingersite.com/wp-content/uploads/2025/11/web-logo2.png" alt="Logo" width={150} height={100} /></div>
                <div className="basis-sm flex items-center gap-2"><PhoneCall size={30} color="#FFFFFF" strokeWidth={1.5} /> +1 818-825-5761</div>
                <div className="basis-xs"><Search /></div>
                <div className="basis-sm flex items-center gap-4 justify-end">
                    <User size={30} color="#FFFFFF" strokeWidth={1.5} />
                    <Heart size={30} color="#FFFFFF" strokeWidth={1.5} />
                    <ShoppingCart size={30} color="#FFFFFF" strokeWidth={1.5} />
                </div>
            </div>
            <Nav />
        </>
    )
}
export default Header;