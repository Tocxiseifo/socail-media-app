"use client"

import { useEffect } from "react"

export default function ServiceWorker() {
    useEffect(() =>{
        if("serviceWorker" in navigator){
            navigator.serviceWorker
            .register("/sw.js")
            .then(() => console.log("Service worker register"))
            .catch(console.error)
        }
    },[])
    return null
}