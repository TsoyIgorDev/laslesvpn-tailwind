import { useState } from "react"
import PricingCard from "../components/PricingCard"
import { pricing } from "../constants"


const Pricing = () => {
    const [activePlan, setActivePlan] = useState(2)

    return (
        <section className="flex justify-center items-center max-container" id="pricing">
            <div className="flex flex-col items-center justify-center max-w-lg">
                <h2 className="text-title">
                    Choose Your Plan
                </h2>

                <p className="mt-5 text-info text-center">
                    Let's choose the package that is best for you and explore it happily and cheerfully.
                </p>

                <div className="flex justify-center items-center gap-12 mt-15">
                    {pricing.map((plan, index) => (
                        <PricingCard key={index} title={plan.title} features={plan.features} price={plan.price} isActive={activePlan === index} onClick={() => setActivePlan(index)} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Pricing