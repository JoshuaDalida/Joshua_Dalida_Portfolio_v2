"use client";
import React, {useEffect, useState} from "react";
import Json_code from "../../public/custom_svg/json_code"
import "./homepage.css"

export default function Home() {
    
  //useState hooks
    //resume
    const [education,setEducaion] = useState([])
    const [hobbies,setHobbies] = useState([])
    const [jobs,setJobs] = useState([]);
    const [projects,setProjects] = useState([]);
    const [skills,setSkills] = useState([]);
    const [stack,setStack] = useState([]);

    

    //fetch data from api
    const getResumeData = async () => {
    try {
      const res = await fetch("/api/resume");
      if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
      
        setEducaion(data.education || []);
        setHobbies(data.hobbies || []);
        setJobs(data.jobs || []);
        setProjects(data.projects || []);
        setSkills(data.skills || []);
        setStack(data.stack || []);
      
  } catch (err) {
    console.error(err);
  }
};
    
    useEffect(() => {
      getResumeData();
    }, []);


  return (
    <div>
      
      <div className="homepage_body">
        <div className="homepage_left">
          <div className="homepage_left_text">
            <h1>Hello, I'm Josh! I am a recent Software Development graduate from Southern Alberta Institute of Technology! </h1>
          </div>
          </div>
        <div className="homepage_right">
          <img
            src="photos/sitting_photo.png"
            alt = "Image of Joshua Dalida"
          />
        </div>
      </div>
      <div className="resume_container">
        

      </div>
    </div>
  );
}
