import React from "react";
import ReactDOM from "react-dom/client";
import "../src/index.css";
import Header from "./components/HeaderSection";
import HeroSection from "./components/HeroSection";
import FooterSection from "./components/FooterSection";
import { ProductSection } from "./components/ProductSection";


        // => JSX Unnderstanding Babel JS
        // => Bable Js Return -> React.createElement()   =>Js Object  => Browser Understand

const paraElement = <h1>saro</h1>
console.log(paraElement);

         //Functional Component



const AppLayoutes = () => {
    return(
        <>
        <Header />
        <HeroSection />
        <ProductSection />
        {/* <ProductCard /> */}
        <FooterSection />
        </>
    )
}

                 //React , Raect-Dom
const reactHeading = React.createElement("h1", null, "Welcome Full  Stack Developer Saro...❤️‍🩹 ")
const reactRoot = ReactDOM.createRoot(document.getElementById("root"))

reactRoot.render(<AppLayoutes />)