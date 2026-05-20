import logo from "../../assets/icons/amorix-icon-no-bg.webp";

export default function AmorixIcon() {
    return (
        <div className="h-18 w-18 bg-white rounded-[20%]">
            <img
                src={logo}
                alt="Amorix"
                className="h-full w-full object-contain"
            />
        </div>
    )
}