export default [
  // {
  //   id:1,
  //   img: "https://images.pexels.com/photos/879109/pexels-photo-879109.jpeg",
  //   time: "6 MIN READ",
  //   title: "The Ultimate Job Masterclass",
  //   desc: "Stop Applying, Start Preparing, and Get Hired",
  //   border: "border-2 border-blue-500",
  //   buttonname:"Read Article",
  //   componentName:"01"
  // },
  // {
  //   id:2,
  //   img: "https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg",
  //   time: "4 MIN READ",
  //   title: "The Importance of Clarity",
  //   desc: "Why most jobseekers fail and how direction changes everything.",
  //   border: "border border-slate-200",
  //   buttonname:"Read Article",
  //   componentName:"02"
  // },
  {
    id:3,
    img: "https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg",
    time: "4 MIN READ",
    title: "The Importance of Clarity",
    desc: "Why most jobseekers fail and how direction changes everything.",
    border: "border border-slate-200",
    buttonname:"Read Article",
    // componentName:"03"
  },
];

export const blogPagedata = {
   heading:"BLOG'S",
   subHeading:"Latest Career Tips & Strategies",
   paragraph:"Learn from real experiences and proven strategies to accelerate your job search"
}

import Blog01 from "../../../src/components/BlogSection/pages/blogs/Blog01/Blog01";
import Blog02 from "../../../src/components/BlogSection/pages/blogs/Blog02/Blog02";
import Blog03 from "../../../src/components/BlogSection/pages/blogs/Blog03/Blog03";

export const blogComponents = {
  "01": Blog01,
  "02": Blog02,
  "03": Blog03
};

