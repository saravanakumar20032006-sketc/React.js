import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "../src/index.css";
import Header from "./components/HeaderSection";
import HeroSection from "./Pages/HeroSection";
import FooterSection from "./components/FooterSection";
import { ProductSection } from "./Pages/ProductSection";
import Counter from "./Pages/Counter";
import Comments from "./Pages/Comments";
import { createBrowserRouter, Link, Outlet, RouterProvider, useParams } from "react-router-dom";
import HomePage from "./Pages/HomePage";
// import ProductDetailPage from "./Pages/ProductDetailPage";
import ErrorPage from "./Pages/ErrorPage";
import Contact from "./Pages/Contact/Contact";
import ImagePage from "./Pages/ImagePage";
import ComponentA from "./Pages/Component/ComponentA";
import { AppProvider } from "./context/AppContext";
import ComponentC from "./Pages/Component/ComponentC";
import Expensive from "./Pages/Expensive";
 
        //   Lazy Suspence         React Optimization
const ProductDetailPage = lazy(()=> import("./Pages/ProductDetailPage"))

// => JSX Unnderstanding Babel JS
// => Bable Js Return -> React.createElement()   =>Js Object  => Browser Understand

// const paraElement = <h1>saro</h1>
// console.log(paraElement);

//Functional Component
const AppLayoutes = () => {

    // console.log("Satrt 1");

    // useEffect(()=>{
    //     console.log("start 2");   
    // })

    // console.log("Satrt 3");
    // var [count, setCount] = useState(10);

    // var [name, setName] = useState("Saravana");

    // var [toggle, setToggle] = useState("OFF")

    // useEffect(() => {
    //     console.log(count);
    //     setCount(count + 1);
    // }, [name, toggle])

    return (
        <>
            <Header />
            <Outlet />
            {/* //Understanding The element Childern */}
            {/* <Counter /> */}
            {/* <HeroSection /> */}
            {/* <ProductSection /> */}
            {/* <h1>Para Element</h1>
            <h1>Count: {count}</h1>
            <h1>{name}</h1>
            <button onClick={() => {
                setName("MERN STACK DEVELOPER SARAVANA")
            }}>Change</button>

            <br />

             <h1>{toggle}</h1>
            <button onClick={() => {
                setToggle("On")
            }}>Change</button> */}
            {/* <ProductCard /> */}
            {/* <Comments /> */}
            <FooterSection />
        </>
    )
}


const Route = createBrowserRouter([
    {
        path: "/",
        element: <AppLayoutes />,     //Header , Navbar
        children: [
            {
                path: "/",
                element: <HomePage />
            },
            {
                path: "/counter",
                element: <Counter />
            },
            {
                path: "/comments",
                element: <Comments />
            },
            {
                path: "/product/:product_id",        //Object
                element: <Suspense fallback={<div className=" text-white bg-black text-center" > Loading Page....</div>} >
                     <ProductDetailPage />
                </Suspense>
            },
            {
                path: "/contact",
                element: <Contact />
            },
            {
                path: "/image",
                element: <ImagePage />
            },
            {
                path: "/component",
                element: <ComponentC />
            },
            {
                path: "/expencive",
                element: <Expensive />
            }

        ],
        errorElement: <ErrorPage />
    }
]);

//React , Raect-Dom
const reactHeading = React.createElement("h1", null, "Welcome Full  Stack Developer Saro...❤️‍🩹 ")
const reactRoot = ReactDOM.createRoot(document.getElementById("root"))
//Total page Render Area
reactRoot.render(
    <AppProvider>
        <RouterProvider router={Route} />
    </AppProvider>)