interface BlogHeaderProps {
  title: string;
}
const BlogHeader = ({ title }: BlogHeaderProps) => {
  return (
   <header className=" border-y border-dark-gray text-center ">
     <h1 className="text-[72px] font-bold leading-none md:text-[160.8px] xl:text-[243.8px]">
        {title}
      </h1>
    </header>
  )
}

export default BlogHeader
