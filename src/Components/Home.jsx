import { useQuery } from "@tanstack/react-query";
import { allposts } from "../api/getallposts.api";
import Cardpost from "./Cardpost/Cardpost";
import Loader from "./Loader/Loader";
import Createpost from "./Createpost/Createpost";

export default function Home() {
  
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["allposts"],
    queryFn: allposts,
    select: (res) => res?.data?.data?.posts,
  });

  if (isLoading) return <Loader />;

  if (isError) {
    return (
      <div className="min-h-screen bg-white pt-20 px-4">
        <div role="alert" className="alert alert-error max-w-md mx-auto">
          <span className="text-white">
            {error.response?.data?.message || error.message}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-20 pb-16">
      <Createpost/>
      <div className="max-w-md mx-auto px-2 flex flex-col gap-6">
        {data?.map((post) => (
          <Cardpost key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
}