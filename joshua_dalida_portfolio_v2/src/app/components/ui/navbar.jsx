"use client"
import React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import "./styles/navbar.css"

export default function Navbar() {

  const [scroll, setScroll] = useState(false)

  useEffect(() => {
        
        const scrollNav = () =>{
        if (window.scrollY >= 150){
          setScroll(true)
          console.log('scrolling')
        }else{
          setScroll(false)
          console.log('top')
        }
      }
  
      window.addEventListener('scroll', scrollNav)
      }, []);

  return(
    <div className="nav">
      <div className= {scroll ? 'navbar_scroll' : 'navbar'}>
        <div className="navbar_container">
            <Link className="navbar_button" href="/">Home</Link>
            <Link className="navbar_button" href = "/about">About</Link>
            <Link className="navbar_button" href = "/experience">Experience</Link>
            <Link className="navbar_button navbar_contact_button" href = "/contact">Contact</Link>
        </div>
      </div>
    </div>


    //mobile
    
)}