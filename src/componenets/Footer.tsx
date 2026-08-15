import { PhoneCall, ArrowUp } from "@deemlol/next-icons";
import Image from "next/image";
import Link from "next/link";

function Footer() {
    return (
        <footer className="bg-[#fdf8f8] text-[#5f6268]">
            <div className="border-t border-[#dedede] px-5 py-12 lg:px-5 lg:py-14">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.15fr_1.15fr_1.15fr_1.2fr] lg:gap-12 pb-10">
                    {/* Column 1 - Logo / Contact */}
                    <div>
                        <Image src="https://mediumvioletred-snake-578278.hostingersite.com/wp-content/uploads/2025/11/web-logo2.png" alt="Logo" width={150} height={100} className="mb-7 h-auto w-[180px]" />
                        <Link href="mailto:shrestaindiangrocery@gmail.com" className="mb-8 block text-[#5f6268] hover:text-[#cb5439]">
                            shrestaindiangrocery@gmail.com
                        </Link>
                        <div className="space-y-3 text-[16px] leading-7">
                            <p>
                                Monday – Saturday: 8:00 am – 4:00pm
                            </p>

                            <p>
                                Sunday: 9:00 am – 5:00pm
                            </p>
                        </div>
                    </div>

                    {/* Column 2 - Useful Links */}
                    <div>
                        <h3 className="mb-20 text-[18px]  font-semibold text-[#174d3a] tracking-wide uppercase">Useful Links</h3>
                        <ul className="pt-4 text-[16px] leading-7">

                            <li className="mb-2">
                                <Link href="/about" className="hover:text-[#cb5439]">About Us</Link>
                            </li>
                            <li className="mb-2">
                                <Link href="/contact" className="hover:text-[#cb5439]">Contact Us</Link>
                            </li>
                            <li className="mb-2">
                                <Link href="/" className="hover:text-[#cb5439]">FAQ</Link>
                            </li>
                            <li className="mb-2">
                                <Link href="/privacy-policy" className="hover:text-[#cb5439]">Privacy Policy</Link>
                            </li>
                            <li className="mb-2">
                                <Link href="/terms-conditions" className="hover:text-[#cb5439]">Terms & Conditions</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3 - Categories */}
                    <div>
                        <h3 className="mb-20 text-[18px]  font-semibold text-[#174d3a] tracking-wide uppercase">Categories</h3>
                        <ul className="pt-4 text-[16px] leading-7">

                            <li className="mb-2">
                                <Link href="/about" className="hover:text-[#cb5439]">All Vegetables</Link>
                            </li>
                            <li className="mb-2">
                                <Link href="/contact" className="hover:text-[#cb5439]">Flours / Rava</Link>
                            </li>
                            <li className="mb-2">
                                <Link href="/" className="hover:text-[#cb5439]">Dals/Beans</Link>
                            </li>
                            <li className="mb-2">
                                <Link href="/" className="hover:text-[#cb5439]">Masala Powders</Link>
                            </li>
                            <li className="mb-2">
                                <Link href="/" className="hover:text-[#cb5439]">Organic</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 1 - Logo / Contact */}
                    <div>
                        <h3 className="mb-20 text-[18px]  font-semibold text-[#174d3a] tracking-wide uppercase">Store Location</h3>
                        <p className="mx-w-[400px] text-[16px] leading-9">
                            22323 Sherman Way,suite 16, Canoga Park, 91303
                        </p>
                        <Link href="tel:+18188255761" className="mt-7 flex h-[82px] items-center justify-center rounded-md border border-[#dedede] px-4 transition-shadow hover:shadow-md">

                            <div className="mr-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#d65b3d]">
                                <PhoneCall size={28} color="#FFFFFF" strokeWidth={1.5} />
                            </div>
                            <span className="text-[24px] font-bold text-[#62656b]">+1 (818) 825-5761</span>
                        </Link>
                    </div>
                </div>
                {/* Bottom Footer */}
                <div className="relative border-t border-[#dedede] px-5 py-5">
                    <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">

                        {/* Copyright */}
                        <p className="text-[15px]">
                            Copyright © 2025 Shresta Indian Grocery – All Rights Reserved.
                        </p>

                        {/* Payment Methods */}
                        <div className="flex items-center gap-2">
                            <Image src="https://mediumvioletred-snake-578278.hostingersite.com/wp-content/uploads/2025/12/pay.png" alt="Payment Methods" width={200} height={50} className="h-auto w-[200px]" />
                        </div>
                    </div>

                </div>
                
            </div>
        </footer>
    )
}

export default Footer;