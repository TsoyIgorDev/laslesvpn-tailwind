import { box, checkPlan } from "../assets"
import Button from "./Button"

const PricingCard = ({ title, features, price, isActive, onClick }) => {
    return (
        <div className={`border-1 flex flex-col items-center w-[330px] h-[760px] rounded-2xl bg-white ${isActive ? 'border-[#F53838]' : 'border-[#DDDDDD]'} cursor-pointer transition-all`} onClick={onClick}>
            <img src={box} alt='box' width={145} height={165} className="object-contein mt-20" />

            <h3 className="text-[#0B132A] font-medium text-xl mt-8">{title}</h3>

            <div className="mt-8 flex flex-col items-start justify-center">
                {features.map((feature) => (
                    <div className="flex gap-2 text-[#4F5665] text-[14px] font-light mb-2" key={feature}>
                        <img src={checkPlan} alt='check' width={24} height={24} className="object-contain" />
                        {feature}
                    </div>
                ))}
            </div>

            <p className="mt-auto text-[#0B132A] text-2xl"> <span className="font-medium">${price}</span> <span className="text-[#4F5665] font-normal">/ mo</span></p>

            <div className='mt-5 mb-12' >
                <Button label={'Select'} isActive={isActive} />
            </div>
        </div>
    )
}

export default PricingCard