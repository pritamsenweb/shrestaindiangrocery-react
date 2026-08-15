import Link from "next/link";

function Nav() {
  return (
    <div className="flex h-12 items-center text-black px-5">
        <ul className="flex gap-4">
            <Link href="/" className="text-[16px] font-normal hover:text-[#20533B] cursor-pointer">All Products</Link>
            <Link href="/shop" className="text-[16px] font-normal hover:text-[#20533B] cursor-pointer">Shop</Link>
            <Link href="/about" className="text-[16px] font-normal hover:text-[#20533B] cursor-pointer">About Us</Link>
            <Link href="/contact" className="text-[16px] font-normal hover:text-[#20533B] cursor-pointer">Contact</Link>
        </ul>
    </div>
    );
}

export default Nav;