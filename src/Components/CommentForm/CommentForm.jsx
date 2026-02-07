import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Circles } from "react-loader-spinner";

const CommentForm = ({ id }) => {
  const [content, setContent] = useState("");

  //   async function createComment() {
  //     setLoading(true);
  //     const value = {
  //       content: content,
  //       post: id,
  //     };
  //     try {
  //       const { data } = await axios.post(
  //         "https://linked-posts.routemisr.com/comments",
  //         value,
  //         {
  //           headers: {
  //             token: localStorage.getItem("token"),
  //           },
  //         }
  //       );
  //       console.log(data);
  //       toast.success(data.message);

  //       // ✅ بعد النجاح فضّي الـ input
  //       setContent("");

  //       setLoading(false);
  //     } catch (error) {
  //       setLoading(false);
  //       toast.error(error.response.data.error);
  //     }
  //   }

  const queryClient = useQueryClient();

  function createComment() {
    const value = {
      content: content,
      post: id,
    };

    return axios.post("https://linked-posts.routemisr.com/comments", value, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
  }

  const { isPending, mutate } = useMutation({
    mutationFn: createComment,
    onSuccess: (data) => {
      //عشن كدا حطينا اتنين داتا muationخلي بالك داتا غير داتا ال
      toast.success(data.data.message);

      queryClient.invalidateQueries({
        queryKey: ["post", id],
      });
      setContent("");
    },
    onError: (error) => {
      toast.error(error);
    },
  });

  return (
    <div className="join mt-4 w-full ">
      <div className="w-full">
        <label className="input join-item w-full">
          <input
            type="text" // 👈 خليها text بدل email عشان ده كومنت مش إيميل
            placeholder="Add your Comment"
            className="w-full"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </label>
      </div>
      <button
        onClick={mutate}
        disabled={isPending || !content.trim()} // 👈 يمنع إرسال فاضي
        className="btn btn-primary join-item"
      >
        {isPending ? (
          <Circles
            height="30"
            width="20"
            color="#fff"
            ariaLabel="circles-loading"
            visible={true}
          />
        ) : (
          <i className="fa-solid fa-paper-plane"></i>
        )}
      </button>
    </div>
  );
};

export default CommentForm;
