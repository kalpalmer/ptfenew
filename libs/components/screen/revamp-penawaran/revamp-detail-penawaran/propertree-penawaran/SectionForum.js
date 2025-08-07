import EllispsisIcon from "@assets/icon/EllipsisComment";
import ReplyIcon from "@assets/icon/ReplyIcon";
import React, {useState} from "react";

export default function SectionForumDetail() {
    const [showReplyForm, setShowReplyForm] = useState(false);
    const handleReplyClick = () => {
        setShowReplyForm(!showReplyForm);
      };
  
    
  return (
    <section className="bg-white antialiased">
      <div className=" mx-auto px-6">
        <div className="flex justify-between items-center mb-6"></div>
        <form className="mb-6">
          <div className="py-2 px-4 mb-4 bg-white rounded-lg rounded-t-lg border border-gray-200">
            <label for="comment" className="sr-only">
              Your comment
            </label>
            <textarea
              id="comment"
              rows="6"
              className="px-0 w-full text-sm text-gray-900 border-0 focus:ring-0 focus:outline-none"
              placeholder="Write a comment..."
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="items-center bg-black py-2.5 px-4 text-xs font-medium text-center text-blue-600  rounded-lg focus:ring-4 "
          >
            Post comment
          </button>
        </form>
        <article className="p-6 text-base border rounded-lg">
          <footer className="flex justify-between items-center mb-2">
            <div className="flex items-center">
              <p className="inline-flex items-center mr-3 text-sm text-blue-600 font-semibold">
                <img
                  className="mr-2 w-6 h-6 rounded-full"
                  src="https://flowbite.com/docs/images/people/profile-picture-2.jpg"
                  alt="Michael Gough"
                />
                Michael Gough
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <time pubdate datetime="2022-02-08" title="February 8th, 2022">
                  Feb. 8, 2022
                </time>
              </p>
            </div>
            <button
              id="dropdownComment1Button"
              data-dropdown-toggle="dropdownComment1"
              className="inline-flex items-center p-2 text-sm font-medium text-center   bg-white rounded-lg hover:bg-gray-100   "
              type="button"
            >
        <EllispsisIcon/>
            </button>
      

            <div
              id="dropdownComment1"
              className="hidden z-10 w-36 bg-white rounded divide-y divide-gray-100 shadow dark:bg-gray-700 dark:divide-gray-600"
            >
              <ul
                className="py-1 text-sm text-gray-700 dark:text-gray-200"
                aria-labelledby="dropdownMenuIconHorizontalButton"
              >
                <li>
                  <a
                    href="#"
                    className="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Edit
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Remove
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Report
                  </a>
                </li>
              </ul>
            </div>
          </footer>
          <p className="text-gray-500 dark:text-gray-400">
            Very straight-to-point article. Really worth time reading. Thank
            you! But tools are just the instruments for the UX designers. The
            knowledge of the design tools are as important as the creation of
            the design strategy.
          </p>
          <div className="flex justify-end mt-4 space-x-4">
            <button
             onClick={handleReplyClick}
              type="button"
              className="flex items-center text-sm text-gray-500 hover:underline dark:text-gray-400 font-medium"
            >
           <ReplyIcon/>
              <span className="text-black text-base leading-7 font-normal">Balas</span>
            </button>
          </div>
          {showReplyForm && (
            <div className="mt-4">
              <textarea
                placeholder="Tulis balasan..."
                className="px-0 w-full text-sm text-gray-900 border-0 focus:ring-0 focus:outline-none"
                required
              ></textarea>
              <button
                type="submit"
                className="items-center bg-black py-2.5 px-4 text-xs font-medium text-center text-blue-600 rounded-lg focus:ring-4 mt-2"
              >
                Kirim Balasan
              </button>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
