import Link from "next/link";

const Header = () => {
    return (
        <header className="bg-black text-white p-4 flex justify-between items-center">
            <Link href="/"><h1 className="text-xl font-bold">UwU Maps</h1></Link>
        </header>
    );
};

export default Header;
