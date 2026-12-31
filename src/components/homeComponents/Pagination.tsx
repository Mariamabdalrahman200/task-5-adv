import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

const Pagination = ({ totalPages, currentPage, setCurrentPage }: PaginationProps) => {
  const pages: number[] = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex flex-col items-center md:flex-row md:justify-between mt-30 pt-20 border-t border-[#EAECF0] dark:border-[#EAECF0]/34">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
        className="flex items-center gap-8 text-[14px] leading-[20px] font-medium text-light-gray dark:text-[##EFEFEF] cursor-pointer disabled:cursor-not-allowed"
      >
        <FiArrowLeft />
        <span>Previous</span>
      </button>

      <div className="flex items-center gap-2">
        {pages.map((page) => (
          <button key={page}
           onClick={() => setCurrentPage(page)}
           className={`w-40 h-40 rounded-[8px] flex items-center justify-center text-[14px] leading-[20px] font-medium cursor-pointer ${
      currentPage === page
        ? "bg-[#F9F5FF] text-[#7F56D9] dark:bg-[#F9F5FF] dark:text-[#112211]"
        : "text-[#667085] dark:text-[#EFEFEF]"
    }`}>
            {page}
          </button>
        ))}
      </div>

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
        className="flex items-center gap-8 text-[14px] leading-[20px] font-medium text-light-gray dark:text-[##EFEFEF] cursor-pointer disabled:cursor-not-allowed"
      >
        <span>Next</span>
        <FiArrowRight />
      </button>
    </div>
  );
};

export default Pagination;