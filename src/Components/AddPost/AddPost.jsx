import React, { useRef } from "react";

const AddPost = () => {
  const postBody = useRef("");
  const postImg = useRef("");

  function addPost() {
    console.log(postBody.current.value);
    console.log(postImg.current?.files[0]);
  }

  return (
    <>
      {/* The button to open modal */}
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <button
        className="btn btn-primary"
        onClick={() => document.getElementById("my_modal_1").showModal()}
      >
        open modal
      </button>
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box relative">
          <h3 className="font-bold text-lg">Add New Post</h3>

          {/*  Body */}
          <textarea
            ref={postBody}
            placeholder="write your thoughts here..."
            className="textarea textarea-primary w-full mt-8 mb-3 bg-[#f6f6f6]"
          ></textarea>

          {/* img  */}

          <div className="flex  items-center justify-center w-full ">
            <label
              htmlFor="dropzone-file"
              className="flex flex-col items-center justify-center w-full h-64 
               border-2 border-gray-300 border-dashed rounded-lg cursor-pointer 
               bg-white hover:bg-gray-100"
            >
              <div className="flex flex-col items-center justify-center pt-5  pb-6">
                <svg
                  className="w-8 h-8 mb-4 text-gray-600 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 16"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                  />
                </svg>
                <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-semibold">Click to upload</span> or drag
                  and drop
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  SVG, PNG, JPG or GIF (MAX. 800x400px)
                </p>
              </div>
              <input
                ref={postImg}
                id="dropzone-file"
                type="file"
                className="hidden"
              />
            </label>
          </div>

          <p className="py-4">
            Press ESC key or click the button below to close
          </p>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}

              <button className="btn ">Close</button>
            </form>
          </div>
          <button
            onClick={addPost}
            className="btn btn-primary absolute bottom-5"
          >
            Add Post
          </button>
        </div>
      </dialog>
    </>
  );
};

export default AddPost;
