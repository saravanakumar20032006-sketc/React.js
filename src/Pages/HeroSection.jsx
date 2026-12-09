import { Link } from "react-router-dom";

const HeroSection = () => {
    return (
       <section className="bg-white dark:bg-gray-900">
  <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
    <div className="mr-auto place-self-center lg:col-span-7">
      <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl dark:text-white">
        Saro e-commerse  wepsite
      </h1>
      <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">
        Welcome to ShopEase! Your one-stop destination for online shopping. We offer high-quality products at affordable prices with a smooth and secure shopping experience
      </p>
      {/* //My VIdeo */}
      <Link
        to={"https://ik.imagekit.io/e68e8p497/SARO_smartphone_advertisement_re__f62c16d5.mp4"}
        className="inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-white rounded-lg bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900"
      >
        View Demo
        
      </Link>
      {/* <a
        href="#"
        className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800"
      >
        Speak to Sales
      </a> */}

    </div>
    <div className=" lg:mt-0 lg:col-span-5 lg:flex">
      <img
        src="https://ik.imagekit.io/e68e8p497/saro-ecommerse.png"
        // https://flowbite.s3.amazonaws.com/blocks/marketing-ui/hero/phone-mockup.png //Origional image
        alt="mockup"
      />
    </div>
  </div>
</section>

    )
}

export default HeroSection;