import React, { useContext, useEffect, useState } from "react";
import { authContext } from "../../Context/AuthContextProvider";
import Login from "./../Login/Login";
import UserInfo from "../UserInfo/UserInfo";
import axios from "axios";
import Posts from "./../Posts/Posts";
import { Circles } from "react-loader-spinner";
import { useQuery } from "@tanstack/react-query";
import AddPost from "../AddPost/AddPost";

const Home = () => {
  // const [posts, setPosts] = useState(null);

  // async function getPosts() {
  //   try {
  //     const { data } = await axios.get(
  //       "https://linked-posts.routemisr.com/posts?limit=50",
  //       {
  //         headers: {
  //           token: localStorage.getItem("token"),
  //         },
  //       }
  //     );
  //     setPosts(data.posts)
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  // useEffect(function () {
  //   getPosts();
  // }, []);

  function getAllPosts() {
    return axios.get("https://linked-posts.routemisr.com/posts?limit=50", {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
  }

  const { data, isLoading, isError, isFetching } = useQuery({
  queryKey: ["posts"],
    queryFn: getAllPosts,
      
   });
  // console.log(data, "data");
  // console.log(isLoading, "isLoading");
  // console.log(isError, "isError");
  // console.log(isFetching, "isFetching");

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
    <>
   
      <section className="  w-full md:w-2/3 lg:w-1/2 p-5  mx-auto my-4">
        <div className="mb-4 ">
             <AddPost/>
           </div>
        {data?.data?.posts.map(function (posts, idx) {
          return <Posts key={idx} posts={posts} />;
        })}
      </section>
      ) : ( )
    </>
  );
};

export default Home;
