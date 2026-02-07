import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import Posts from "../Components/Posts/Posts";
import { Circles } from 'react-loader-spinner';
import { useParams } from "react-router-dom";

const PostDetails = () => {


    const {id} = useParams()
  
    
  function getSinglePost() {
    return axios.get(
      `https://linked-posts.routemisr.com/posts/${id}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  const { data, isLoading } = useQuery({
    queryKey: ["post",id],
    queryFn: getSinglePost,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Circles
          height="80"
          width="80"
          color="blue"
          ariaLabel="circles-loading"
          wrapperStyle={{}}
          wrapperClass=""
          visible={true}
        />
      </div>
    );
  }

  return (
    <section className="  w-full md:w-2/3 lg:w-1/2 p-5  mx-auto my-4">
      <Posts posts={data?.data.post}  isPostDetails={true}/>
    </section>
  );
};

export default PostDetails;
