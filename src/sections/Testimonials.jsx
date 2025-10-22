import { testimonials } from "../constants"
import TestimonialCard from "../components/TestimonialCard"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useState } from "react"
import { motion } from "framer-motion"

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0)

    const handlePrev = () => {
        setActiveIndex((prev) =>
            prev === 0 ? testimonials.length - 1 : prev - 1
        )
    }

    const handleNext = () => {
        setActiveIndex((prev) =>
            prev === testimonials.length - 1 ? 0 : prev + 1
        )
    }

    const getPosition = (index) => {
        const lastIndex = testimonials.length - 1
        if (index === activeIndex) return "center"
        if (index === (activeIndex + 1) % testimonials.length) return "right"
        if (index === (activeIndex - 1 + testimonials.length) % testimonials.length) return "left"
        return "hidden"
    }

    return (
        <section className="flex flex-col justify-center items-center max-container overflow-hidden" id="testimonials">
            <div className="flex flex-col items-center justify-center max-w-lg text-center">
                <h2 className="text-title">
                    Trusted by Thousands of Happy Customers
                </h2>
                <p className="mt-5 text-info">
                    See <span className="font-medium">LaslesVPN</span> everywhere to make it easier for you when you move locations.
                </p>
            </div>

            {/* Карусель */}
            <div className="relative w-full flex justify-center items-center mt-14 h-[400px]">
                {testimonials.map((testimonial, i) => {
                    const position = getPosition(i)
                    let scale = 1
                    let opacity = 0.9
                    let zIndex = 1
                    let x = 0

                    if (position === "center") {
                        opacity = 1
                        zIndex = 3
                        x = 0
                    } else if (position === "left") {
                        x = -450
                        zIndex = 2
                    } else if (position === "right") {
                        x = 450
                        zIndex = 2
                    } else {
                        opacity = 0
                        x = 0
                        zIndex = 0
                    }

                    return (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity, scale, x, zIndex }}
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                            className="absolute flex justify-center w-full"
                        >
                            <TestimonialCard
                                {...testimonial}
                                isActive={position === "center"}
                            />
                        </motion.div>
                    )
                })}
            </div>

            <div className="flex justify-between items-center w-full mt-14">
                <div className="flex justify-center items-start gap-[15px]">
                    {testimonials.map((_, i) => (
                        <div
                            key={i}
                            className={`${activeIndex === i
                                ? "w-[45px] h-[15px] rounded-full bg-[#F53838]"
                                : "w-[15px] h-[15px] rounded-full bg-[#DDE0E4]"
                                } transition-all duration-300`}
                        ></div>
                    ))}
                </div>
                <div className="flex justify-center gap-5">
                    <button
                        onClick={handlePrev}
                        className="w-[60px] h-[60px] flex items-center justify-center border border-[#F53838] rounded-full text-[#F53838] cursor-pointer "
                    >
                        <ArrowLeft size={30} />
                    </button>
                    <button
                        onClick={handleNext}
                        className="w-[60px] h-[60px] flex items-center justify-center bg-[#F53838] text-white rounded-full cursor-pointer "
                    >
                        <ArrowRight size={30} />
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Testimonials
