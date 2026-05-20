export default function HeaderNavButton({ text, link }) {
    return (
        <a
            href={link}
            className="text-sm tracking-wide cursor-pointer text-white/80 transition-all duration-300 hover:text-pink-300"
        >
            {text}
        </a>
    )
}