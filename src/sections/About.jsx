import { abouts } from "../constants"
import AboutCard from "../components/AboutCard"

const About = () => {
    return (
        <section className="flex justify-around items-center max-container py-20 shadow-xl rounded-2xl" id="about-us">
            {abouts.map((about) => (
                <AboutCard imgURL={about.imgURL} title={about.title} description={about.description} key={about.description} />
            ))}
        </section>
    )
}

export default About