'use client'
import { signIn } from "next-auth/react";
import React from "react";

const LoginBtn = () => {
    return (
        <button className='btn btn-neutral' onClick={() => signIn()}>Login</button>
    );
};

export default LoginBtn;