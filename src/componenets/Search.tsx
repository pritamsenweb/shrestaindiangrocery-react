function Search() {
  return (
    <div className="flex items-center w-full max-w-[840px] h-12 gap-2 border border-white-400 rounded-full px-1.5 pl-5">
      <input type="text" placeholder="Search for products..." className="h-full flex-1 bg-transparent text-white text-[16px] outline-none placeholder:text-white" />
        <button type="submit" className="h-10 min-w-[124px] bg-[#20533B] text-white px-4 py-2 rounded-full transition-colors hover:bg-[#cb5439]">Search</button>
    </div>
  );
}

export default Search;