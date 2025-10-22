import { standart } from "../assets"
import { Instagram, Twitter, Facebook } from "lucide-react"
import { footerLinks } from "../constants"

const Footer = () => {
    return (
        <footer className="flex justify-between items-center max-container" id="help">
            <div className="flex flex-col justify-center items-start max-w-md">
                <div className="flex gap-2 items-center">
                    <img src={standart} alt="logo" width={35} height={35} />
                    <h3 className='text-[#0B132A] text-xl font-medium'>Lasles<span className='font-bold'>VPN</span></h3>
                </div>
                <p className="mt-5 text-info"><span className='font-medium'>LaslesVPN</span> is a private virtual network that has unique features and has high security.</p>
                <div className="mt-8 flex justify-center items-center gap-5">
                    <div className="w-8 h-8 bg-white rounded-full flex justify-center items-center  cursor-pointer">
                        <Facebook size={20} color="red" />
                    </div>
                    <div className="w-8 h-8 bg-white rounded-full flex justify-center items-center cursor-pointer">
                        <Twitter size={20} color="red" />
                    </div>
                    <div className="w-8 h-8 bg-white rounded-full flex justify-center items-center cursor-pointer">
                        <Instagram size={20} color="red" />
                    </div>
                </div>
                <p className="mt-8 text-sm text-[#AFB5C0] font-light">©2020LaslesVPN</p>
            </div>

            <div className="flex justify-center items-start gap-28">
                {footerLinks.map((footerLink) => (
                    <div key={footerLink.title} className="flex flex-col justify-center items-start">
                        <h4 className="text-lg text-[#0B132A] font-medium mb-5">{footerLink.title}</h4>
                        {footerLink.links.map((link) => (
                            <a className="mb-2.5 text-[16px] text-[#4F5665] font-light" href="">{link}</a>
                        ))}
                    </div>
                ))}
            </div>
        </footer>
    )
}

export default Footer