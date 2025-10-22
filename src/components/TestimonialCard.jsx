import { star } from "../assets"

const TestimonialCard = ({ name, location, rating, text, imgURL, isActive, onClick }) => {
    return (
        <div className={`p-8 border-1 ${isActive ? `border-[#F53838]` : `border-[#DDDDDD]`} w-[400px] h-[230px] rounded-2xl flex flex-col`}>
            <div className="w-full flex justify-between items-center transition">
                <div className="flex gap-5">
                    <img src={imgURL} alt="author" className="object-contain rounded-full" width={50} height={50} />
                    <div className="flex flex-col justify-center items-start">
                        <h4 className="font-medium text-lg text-[#0B132A]">{name}</h4>
                        <p className="font-normal text-[14px] text-[#4F5665]">{location}</p>
                    </div>
                </div>
                <div className="flex justify-center items-start gap-2.5">
                    <p className="font-normal text-[14px] text-[#0B132A]">{rating}</p>
                    <img src={star} alt="star" className="object-contain" width={16} height={16} />
                </div>
            </div>

            <p className="font-light text-[16px] text-[#0B132A] leading-normal mt-5">"{text}"</p>
        </div>
    )
}

export default TestimonialCard