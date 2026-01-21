import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Forgot_password_page() {
    return(
        <>
        <div className="all_items">
            <motion.div
             initial={{opacity:0,}}
                animate={{opacity:1}}
                transition={{duration:0.5}}
            className="border">
             
                <h1 className="title_logo">NAJIBOX</h1>
               <div className="header">
                    <h3>Recover your password</h3>
                    
                </div>
                <form>
                <div className="inp">
                <input type="email" placeholder="Email" required/></div>
                <div className="btn">
                    <button type="submit">Send Me Email</button>
                </div></form>
                <div className="link_register">
                                    <p>Don't have an account?</p>
                                    <Link className="link" to="/register">Register</Link>
                                </div>
            </motion.div>
        
        </div>
        </>
    );
}