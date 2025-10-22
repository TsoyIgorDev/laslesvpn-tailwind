import { global } from "../assets"
import { apps } from "../constants"

const Testimonials = () => {
    return (
        <section className="flex flex-col justify-center items-center max-container">
            <div className="flex flex-col items-center justify-center max-w-lg">
                <h2 className="text-title text-center">
                    Huge Global Network of Fast VPN
                </h2>

                <p className="mt-5 text-info text-center">
                    See <span className="font-medium">LaslesVPN</span> everywhere to make it easier for you when you move locations.
                </p>
            </div>

            <img src={global} alt="map" width={1060} height={537} className="object-contain mt-36" />

            <div className="flex items-center justify-evenly w-full mt-20">
                {apps.map((app) => (
                    <img src={app.imgURL} alt={app.title} key={app.title} width={190} height={60} className="object-contain" />
                ))}
            </div>
        </section>
    )
}

export default Testimonials