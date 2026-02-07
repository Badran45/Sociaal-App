import React from "react";
import UserInfo from "../UserInfo/UserInfo";
import { Link } from "react-router-dom";
import CommentForm from "../CommentForm/CommentForm";
import AddPost from "../AddPost/AddPost";

const Posts = ({ posts, isPostDetails }) => {
  // console.log(posts);

  return (
    <>
      
      <div className="bg-[#f6f6f6] p-5 rounded-sm  mb-7">
        <div className="head">
        
          <UserInfo
            UserName={posts.user.name}
            UserImg={posts.user.photo}
            CreateAt={posts.createdAt}
          />
        </div>

        {/* Body */}
        <div className=" body my-3">
          <p>{posts?.id}</p>
          <p>{posts.body}</p>
          <img className="w-full my-2 rounded-xl" src={posts.image} alt="" />
        </div>

        {/* Comment */}
        {posts?.comments && !isPostDetails ? (
          <div className="bg-[#eaeaea] rounded-sm p-4 mt-8">
            <Link to={`/postdetails/${posts.id}`} className="text-blue-600">
              view all Comments
            </Link>
            <UserInfo
              UserName={posts?.comments[0]?.commentCreator?.name}
              UserImg={
                posts?.comments[0]?.commentCreator?.photo.includes("undefined")
                  ? "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
                  : posts?.comments[0]?.commentCreator?.photo
              }
              CreateAt={posts.comments[0]?.createdAt}
            />
            <p className="mt-4">{posts?.comments[0]?.content}</p>
          </div>
        ) : (
          <>
            {posts?.comments &&
              posts?.comments.map(function (post, idx) {
                return (
                  <div key={idx} className="bg-[#eaeaea] rounded-sm p-4 mt-5">
                    <UserInfo
                      UserName={post.commentCreator?.name}
                      UserImg={
                        post.commentCreator?.photo.includes("undefined")
                          ? "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
                          : post.commentCreator?.photo
                      }
                      CreateAt={post.createdAt}
                    />
                    <p className="mt-4">{post.content}</p>
                  </div>
                );
              })}
          </>
        )}
        <CommentForm id={posts.id} />
      </div>
    </>
  );
};

export default Posts;
