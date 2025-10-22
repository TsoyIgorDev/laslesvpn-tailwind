import { illustration2 } from "../assets"
import { features } from "../constants"

const Features = () => {
    return (
        <section className="flex items-center justify-between max-container" id="features">
            <img src={illustration2} alt="" width={611} height={382} />

            <div className="flex flex-col items-start max-w-lg">
                <h2 className="text-title">
                    Want anything to be easy with <span className="font-bold">LaslesVPN.</span>
                </h2>

                <p className="mt-5 text-info">
                    Provide a network for all your needs with ease and fun using <span className="font-medium">LaslesVPN</span> discover interesting features from us.
                </p>

                {features.map((feature) => (
                    <div key={feature.text} className="flex gap-3 justify-center items-center mt-6">
                        <img src={feature.imgURL} alt="" className="object-contain" width={24} height={24} />
                        <p className="text-[14px] text-[#4F5665] font-normal">{feature.text}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Features