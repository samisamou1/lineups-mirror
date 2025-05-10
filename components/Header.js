import Link from "next/link";

const Header = () => {
    return (
        <header className="bg-black text-white p-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">
                <Link href="/">UwU Maps</Link>
            </h1>

            {/*
            <nav>
                <ul className="flex space-x-4">
                    <li>
                        <Link href="/maps">Maps</Link>
                    </li>
                    <li>
                        <Link href="/agents">Agents</Link>
                    </li>
                    <li>
                        <Link href="/contribute">Contribuer</Link>
                    </li>
                </ul>
            </nav>
            */}
        </header>
    );
};

export default Header;
