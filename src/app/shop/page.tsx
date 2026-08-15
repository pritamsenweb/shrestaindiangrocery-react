import PageTitle from "@/componenets/PageTitle";


function ShopPage() {
    return (
        <>
            <PageTitle title="Shop" />
            {/* Shop Content */}
                <div className="mx-auto max-w-[1400px] px-5 py-12">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
                        {/* Sidebar */}
                        <div className="space-y-6">
                            <div className="rounded-lg border border-[#e9ddd3] bg-white p-6 shadow-sm">
                                <h3 className="mb-4 text-lg font-semibold text-[#174d3a]">Categories</h3>
                                <ul className="space-y-2 text-[#4f565d]">
                                    <li>
                                        <a href="#" className="block hover:text-[#cb5439]">All Vegetables</a>
                                    </li>
                                    <li>
                                        <a href="#" className="block hover:text-[#cb5439]">Flours / Rava</a>
                                    </li>
                                    <li>
                                        <a href="#" className="block hover:text-[#cb5439]">Dals/Beans</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                       

                    </div>
                </div>
        </>
    );
}

export default ShopPage;