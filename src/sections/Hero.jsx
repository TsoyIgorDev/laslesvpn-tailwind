import { illustration1 } from "../assets"
import Button from "../components/Button"

const Hero = () => {
    return (
        <section className="flex items-center justify-between max-container">
            <div className="flex flex-col items-start max-w-lg">
                <h2 className="text-title">
                    Want anything to be easy with <span className="font-bold">LaslesVPN.</span>
                </h2>

                <p className="mt-5 text-info">
                    Provide a network for all your needs with ease and fun using <span className="font-medium">LaslesVPN</span> discover interesting features from us.
                </p>

                <div className="mt-12">
                    <Button label={"Get Started"} isActive isSquare />
                </div>
            </div>

            <img src={illustration1} alt="" width={611} height={382} />
        </section>
    )
}

export default Hero