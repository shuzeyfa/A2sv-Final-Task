"use client"
import React, {useState,useEffect} from "react";
import JobCard from "../../component/jobCard"
import {signOut, useSession} from "next-auth/react"
import { useRouter } from "next/navigation";

import {jobs} from "../../data/data"
const criteria = ["Alphabetic", "recent", "start_date"];
export default function Dashboard() {

  const [jobList, setJobs] = useState(jobs);
  const [sorttype, setSortType] = useState(criteria[0]);

  function check(type: string){
    let sorted = [...jobList];
    if (type === "Alphabetic") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (type === "start_date") {
      sorted.sort(
        (a, b) =>
          new Date(a.about.start_date).getTime() -
          new Date(b.about.start_date).getTime()
      );
    } else {
      sorted.sort(
        (a, b) =>
          new Date(a.about.posted_on).getTime() -
          new Date(b.about.posted_on).getTime()
      );
    }

    setJobs(sorted);
    setSortType(type);
  }
  

  useEffect(() => {
    let sorted = [...jobs];
    sorted.sort((a,b) => a.title.localeCompare(b.title));

    setJobs(sorted);
  },[]);

   const router = useRouter();
   const { data: session, status } = useSession();
   if (status === "loading") {
     return <p className="text-center text-gray-400 mt-32">Loading...</p>;
   }

  //  console.log(session?.accessToken);
   if (status === "authenticated"){
  return (
    <>
      <div className="w-[1392px]  min-h-screen mx-auto pr-[123px] pb-[72px] pl-[124px] gap-[40px] pt-[72px]">
        <div className=" w-[919px]  ">
          <div className=" w-[919px] h-[68px] ">
            <div className="flex justify-between">
              <span className="font-black text-[32px] w-[216px] h-[28px] leading-[120%] tracking-[0%] font-poppins">
                Opportunities
              </span>
              <div className="pr-12">
                <label className="text-gray-400">sorted by:- </label>
                <select
                  className="w-[180px] h-[26px]  rounded border-[1px] border-gray-300 gap-[12px] rotate-0 opacity-100"
                  value={sorttype}
                  onChange={(e) => check(e.target.value)}
                >
                  {criteria.map((item, index) => (
                    <option key={index}>{item}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/signin" })}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 mr-4"
              >
                Log out
              </button>
            </div>

            <h2 className=" text-[#7C8493] w-[146px] h-[26px] font-epilogue ">
              showing {jobs.length} result
            </h2>
          </div>

          {jobList.map((job) => (
            <JobCard
              key={job.id}
              id={job.id}
              title={job.title}
              description={job.description}
              responsibility={job.responsibilities}
              ideal={job.ideal_candidate}
              where={job.when_where}
              about={job.about}
              company={job.company}
              image={job.image}
            />
          ))}
        </div>
      </div>
    </>
  );
    }
     return (
       <div className="flex items-center justify-center h-screen bg-gray-100">
         <div className="bg-white shadow-md rounded-2xl p-8 w-[360px] text-center">
           <h1 className="text-2xl font-bold mb-4">You are not logged in</h1>
           <p className="text-gray-600 mb-6">
             Please login to access this page.
           </p>
           <button
             onClick={() => router.push("/signin")} // default signIn will show provider options
             className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
           >
             Login
           </button>
         </div>
       </div>
     );
}
