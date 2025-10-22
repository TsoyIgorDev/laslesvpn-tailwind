const Button = ({ label, isActive, isSquare, imgURL }) => {
    return (
        <button className={`flex justify-center items-center cursor-pointer text-[16px] font-medium  ${isActive ? `text-[#ffffff] border-0 bg-[#F53838] shadow-[0_25px_45px_rgba(245,56,56,0.35)]` : `text-[#F53855] border border-[#F53855]`} ${isSquare ? `rounded-xl px-20 py-4 border-0` : `rounded-full px-11 py-3`} transition-all`}>
            {imgURL && <img src={imgURL} />}
            {label}
        </button>
    )
}

export default Button