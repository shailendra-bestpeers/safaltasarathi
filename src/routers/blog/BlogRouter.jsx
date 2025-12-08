import { useParams } from "react-router-dom";
import { blogComponents } from "../../../app/data/blog/blogData";

const BlogRouter = () => {
  const { blogId } = useParams();

  const BlogComponent = blogComponents[blogId];

  if (!BlogComponent) {
    return <h1>Blog Not Found</h1>;
  }

  return <BlogComponent />;
};

export default BlogRouter;
