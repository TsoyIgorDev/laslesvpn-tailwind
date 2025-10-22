const AboutCard = ({ imgURL, title, description }) => {
    return (
        <div className="flex justify-center items-center gap-9">
            <img src={imgURL} alt={description} height={55} width={55} className="object-contain" />
            <div className="flex flex-col items-start justify-center gap-1.5">
                <h3 className="font-bold text-[#0B132A] text-2xl">{title}</h3>
                <p className="font-normal text-[#4F5665] text-xl">{description}</p>
            </div>
        </div>
    )
}

export default AboutCard