import Link from "next/link";

const Header = () => {
    return (
        <header className="bg-black text-white p-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">
                <Link href="/">UwU Maps</Link>
            </h1>
        </header>
    );
};

export default Header;
