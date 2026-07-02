import { useEffect, useState } from "react";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";
import ProductCard from "../common/ProductCard";
import axios from "axios";



function Home() {
  const [current, setCurrent] = useState(0);
  const [slides,setSlides]=useState([]);
  const [feature_product,setfeature_product] = useState([])
  const[new_product,setnew_product] = useState([]);
   const[selling_product,setselling_product] = useState([]);


  useEffect(()=>{
    axios.get("https://a2zithub.org/dairy/abi/slider_det").then((res)=>{
      console.log("server Response",res.data);
      setSlides(res.data);
    })
  },[])

  useEffect(() => {
    if (slides.length===0) return;

    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(slider);
  }, [slides]);

  useEffect(()=>{

    axios.get("https://a2zithub.org/dairy/abi/feature_product").then((res)=>{
      setfeature_product(res.data)
    })
  },[])

   useEffect(()=>{

    axios.get("https://a2zithub.org/dairy/abi/new_product").then((res)=>{
      setnew_product(res.data)
    })
  },[])

  useEffect(()=>{

    axios.get("https://a2zithub.org/dairy/abi/best_selling_product").then((res)=>{
      setselling_product(res.data)
    })
  },[])


  return (
    <>
      <Navbar/>

      {/* Hero Slider */}
      <section className="relative h-[300px] md:h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.slider_tbl_id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <a href={slide.slider_btn} target="_blank">
            <img
              src={slide.slider_img}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            </a>
          </div>
        ))}
      </section>

      {/* Featured Products */}
      <section className="py-10 px-6">
        <h2 className="text-3xl font-bold mb-6">
          Featured Products
        </h2>

         <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-5">
          {feature_product.map((val,index)=>(
                      <ProductCard data={val} />

          ))}
          
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-10 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold mb-6">
          New Arrivals
        </h2>

        <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-5">
         
           
        
   {new_product.map((val,index)=>(
     <ProductCard data={val} />
   ))}

         
          

        </div>
      </section>

      {/* Best Selling Products */}
      <section className="py-10 px-6">
        <h2 className="text-3xl font-bold mb-6">
          Best Selling Products
        </h2>

        <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-5">

          
          
          {selling_product.map((val,index)=>(
          <ProductCard data={val} />
        ))}
          

        </div>
      </section>

      <Footer/>

      
    </>
  );
}

export default Home;