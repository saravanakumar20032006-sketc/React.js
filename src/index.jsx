import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "../src/index.css";
import Header from "./components/HeaderSection";
import HeroSection from "./components/HeroSection";
import FooterSection from "./components/FooterSection";
import { ProductSection } from "./components/ProductSection";
import Counter from "./components/Counter";
import Comments from "./components/Comments";
import { createBrowserRouter, Link, Outlet, RouterProvider, useParams,  } from "react-router-dom";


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
const HomePage = ()=> {
    return <>
    <HeroSection />
    <ProductSection />
    </>
}

const ErrorPage = () => {
    return <section className="bg-white  dark:bg-gray-900">
  <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
    <div className="mx-auto max-w-screen-sm text-center">
      <h1 className="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-primary-600 dark:text-primary-500">
        404
      </h1>
      <p className="mb-4 text-3xl tracking-tight font-bold text-gray-900 md:text-4xl dark:text-white">
        Something's missing Saro.
      </p>
      <p className="mb-4 text-lg font-light text-gray-500 dark:text-gray-400">
        Sorry, we can't find that page. You'll find lots to explore on the home
        page.{" "}
      </p>

       {/* //Using Link method to navigate */}
      <Link
        to={"/"}
        className="inline-flex text-white bg-primary-600 hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-primary-900 my-4"
      >
        Back to Homepage
      </Link>
    </div>
  </div>
</section>

}

const ProductDetailPage = () => {
    const data = useParams();
    console.log(data);
    return(
        <>
        <h1>Product Detail{data.product_id}</h1>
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
                element: <ProductDetailPage />
            }
            
        ],
        errorElement: <ErrorPage />
    }
]);

//React , Raect-Dom
const reactHeading = React.createElement("h1", null, "Welcome Full  Stack Developer Saro...❤️‍🩹 ")
const reactRoot = ReactDOM.createRoot(document.getElementById("root"))

reactRoot.render(<RouterProvider router={Route} />)