import React from 'react'
import Header from '../Teachers/pages/Header'
import { Outlet } from 'react-router-dom'

export default function TeacherLayout() {

    return (
        <>
            <Header />
            <Outlet />
        </>
    )
}
