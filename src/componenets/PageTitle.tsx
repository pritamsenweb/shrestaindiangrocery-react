function PageTitle({ title }: { title: string }) {
    return (
        <div className="w-full min-h-[150px] bg-[#fff8ec] flex flex-col items-center justify-center">
                <h1 className="text-5xl font-bold">{title}</h1>
        </div>
    );
}

export default PageTitle;