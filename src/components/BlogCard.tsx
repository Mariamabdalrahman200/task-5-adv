import { FiArrowUpRight } from "react-icons/fi";
import type { BlogItem } from "../interfaces";
const categoryColors = [
  "bg-[#F9F5FF] text-[#6941C6]", 
  "bg-[#EEF4FF] text-[#3538CD]", 
  "bg-[#FDF2FA] text-[#C11574]", 
  "bg-[#ECFDF3] text-[#027A48]", 
  "bg-[#FFF6ED] text-[#C4320A]", 
];
interface BlogCardProps {
  blog: BlogItem;
  layout?: "vertical" | "horizontal" | "wide";
}

const BlogCard = ({ blog, layout = "vertical" }: BlogCardProps) => {
  return (
   
      <div 
    //   className={`flex flex-col ${
    //     layout !== "vertical" ? "md:flex-row" : ""
    //   } ${
    //     layout === "horizontal"
    //       ? "gap-[24px]"
    //       : layout === "wide"
    //       ? "gap-[32px]"
    //       : "gap-[24px] lg:gap-[32px]"
    //   }`}
     className={`grid grid-cols-1 ${
    layout !== "vertical" ? "md:grid-cols-2" : ""
  } ${
    layout === "horizontal"
      ? "gap-[24px]"
      : layout === "wide"
      ? "gap-[32px]"
      : "gap-[24px] lg:gap-[32px]"
  }`}
      >
    
      <img src={blog.image} alt={blog.title}  className="object-cover"/>

      <div className="flex flex-col gap-[24px] flex-1">
    
        <p className="font-semibold text-[14px] leading-[20px] text-purple">
          {blog.author} • {blog.date}
        </p>

  
        <div className="flex items-start justify-between">
          <h3   className={`font-semibold ${
    layout === "horizontal"
      ? "text-[18px] leading-[28px]"
      : "text-[24px] leading-[32px]"
  }`}>{blog.title}</h3>
         {layout !== "horizontal" && <FiArrowUpRight size={24} />}
        </div>

     
        <p className="text-[16px] leading-[24px] text-light-gray dark:text-dark-gray">{blog.description}</p>

        <div className="flex flex-wrap items-center gap-8">
          {blog.categories.map((category, index) => (
            <div key={index}  className={`font-medium text-[14px] leading-[20px] px-[10px] py-[2px] rounded-full ${
                categoryColors[index % categoryColors.length]
              }`}>{category}</div>
          ))}
        </div>
      </div>
   
    </div>
  )
}

export default BlogCard
