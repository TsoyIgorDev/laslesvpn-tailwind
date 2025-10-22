import { standart } from '../assets'
import { navLinks } from '../constants'
import Button from './Button'

const Nav = () => {
    return (
        <header className="max-container flex justify-between items-center py-12">
            <div className="flex gap-2 items-center">
                <img src={standart} alt="logo" width={35} height={35} />
                <h3 className='text-[#0B132A] text-xl font-medium'>Lasles<span className='font-bold'>VPN</span></h3>
            </div>

            <ul className='flex gap-10 items-center'>
                {navLinks.map((link) => (
                    <li key={link.label}>
                        <a href={link.href} className='text-[#4F5665] text-[16px] font-normal'>
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>

            <div className='flex justify-center items-center gap-7'>
                <a href="/">Sign In</a>
                <Button label="Sign Up" />
            </div>
        </header >
    )
}

export default Nav