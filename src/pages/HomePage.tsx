import { useDispatch, useSelector } from "react-redux";
import BlogHeader from "../components/homeComponents/BlogHeader";
import type { RootState } from "../redux/store";
import BlogCard from "../components/BlogCard";
import Container from "../components/Container";
import Pagination from "../components/homeComponents/Pagination";
import { setCurrentPage } from "../redux/slices/blogSlice";

const HomePage = () => {
  const dispatch = useDispatch();
  const { blogs, currentPage } = useSelector((state: RootState) => state.blogs);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(blogs.length / itemsPerPage);
  const lastItemIndex = currentPage * itemsPerPage;
  const firstItemIndex = lastItemIndex - itemsPerPage;
  const currentBlogs = blogs.slice(firstItemIndex, lastItemIndex);
  const length = blogs.length;
  return (
    <div>
      <BlogHeader title="THE BLOG" />
      <Container>
        <section>
          <h2 className="font-semibold text-[24px] leading-[32px] mb-32">
            Recent blog posts
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
            <BlogCard blog={blogs[length - 1]} layout="vertical" />

            <div className="flex flex-col gap-32">
              <BlogCard blog={blogs[length - 2]} layout="horizontal" />
              <BlogCard blog={blogs[length - 3]} layout="horizontal" />
            </div>

            <div className="lg:col-span-2">
              <BlogCard blog={blogs[length - 4]} layout="wide" />
            </div>
          </div>
        </section>
        <section>
          <h2 className="font-semibold text-[24px] leading-[32px] mb-32">
            All blog posts
          </h2>
          <div className="grid grid-cols-1 gap-y-24 md:grid-cols-2 md:gap-x-16 md:gap-y-24 lg:grid-cols-3 lg:gap-x-32 lg:gap-y-48">
            {currentBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} layout="vertical" />
            ))}
          </div>

          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            setCurrentPage={(page) => dispatch(setCurrentPage(page))}
          />
        </section>
      </Container>
    </div>
  );
};

export default HomePage;
