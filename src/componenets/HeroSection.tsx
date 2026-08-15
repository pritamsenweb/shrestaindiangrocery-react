function HeroSection() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-[600px] bg-[#20533B] text-white">
      <h1 className="text-4xl font-bold mb-4">Welcome to Our Store</h1>
      <p className="text-lg mb-8">Find the best products at unbeatable prices.</p>
      <button className="bg-[#cb5439] text-white px-6 py-3 rounded-full transition-colors hover:bg-[#20533B]">Shop Now</button>
    </div>
  );
}

export default HeroSection;