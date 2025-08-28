import logo from "/logo.png"
export default function Header() {
    return (
        <>
            <section className="flex justify-around items-center mt-8">
                <a href="#"><img src={logo} className="w-[300px]" alt="Logo donjacob" /></a>
                <nav className="flex gap-10 items-center text-[25px]">
                    <a className="hover:bg-red-700 rounded-xl p-3 hover:text-white" href="#">Menu</a>
                    <a className="hover:bg-red-700 rounded-xl p-3 hover:text-white" href="#">Categorias</a>
                    <a className="hover:bg-red-700 rounded-xl p-3 hover:text-white" href="#">Puntos de ventas oficiales</a>
                    <a className="hover:bg-red-700 rounded-xl p-3 hover:text-white" href="#">Blog</a>
                </nav>
            </section>
        </>
    )
}