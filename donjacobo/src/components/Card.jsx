export default function card(){
    return(
        <>
            <h2 className="my-16 text-center text-[40px]">Carrito de compras</h2>

            <main className="grid grid-cols-3 gap-5 w-[1200px] mx-auto">               
                <figure className="bg-gray-200 flex flex-col items-center mb-8 rounded-[15px] col-span-2 p-6">
                    <img className="w-[40%] p-9" src="/Genovesa.png" alt="" />
                    <h3 className="text-[35px]">Genovesa</h3>
                    <section className="flex flex-col items-center gap-5">
                        <p className="text-[20px]">Deliciosas genovesas</p>
                        <a className="bg-red-700 p-2 text-[20px] rounded-[13px] text-white mb-4" href="#">Add car</a>    
                    </section>
                </figure> 
                <figure className="bg-gray-200 flex flex-col items-center mb-8 rounded-[15px]">
                    <img className="w-[60%] p-9" src="/Zepeline.png" alt="" />
                    <h3 className="text-[35px]">Zepeline</h3>
                    <section className="flex flex-col items-center gap-5">
                        <p className="text-[20px]">Deliciosas Zepeline</p>
                        <a className="bg-red-700 p-2 text-[20px] rounded-[13px] text-white mb-4" href="#">Add car</a>    
                    </section>
                </figure> 
                <figure className="bg-gray-200 flex flex-col items-center mb-8 rounded-[15px]">
                    <img className="w-[60%] p-9" src="/Cobitos.png" alt="" />
                    <h3 className="text-[35px]">Cobitos</h3>
                    <section className="flex flex-col items-center gap-5">
                        <p className="text-[20px]">Deliciosas Cobitos</p>
                        <a className="bg-red-700 p-2 text-[20px] rounded-[13px] text-white mb-4" href="#">Add car</a>    
                    </section>
                </figure> 
                <figure className="bg-gray-200 flex flex-col items-center mb-8 rounded-[15px] col-span-2">
                    <img className="w-[40%] p-9" src="/Reposteria.png" alt="" />
                    <h3 className="text-[35px]">Reposteria</h3>
                    <section className="flex flex-col items-center gap-5">
                        <p className="text-[20px]">Deliciosas Reposteria</p>
                        <a className="bg-red-700 p-2 text-[20px] rounded-[13px] text-white mb-4" href="#">Add car</a>    
                    </section>
                </figure> 
                <figure className="bg-gray-200 flex flex-col items-center mb-8 rounded-[15px] col-span-2">
                    <img className="w-[40%] p-9" src="/Snacks.png" alt="" />
                    <h3 className="text-[35px]">Snacks</h3>
                    <section className="flex flex-col items-center gap-5">
                        <p className="text-[20px]">Deliciosas Snacks</p>
                        <a className="bg-red-700 p-2 text-[20px] rounded-[13px] text-white mb-4" href="#">Add car</a>    
                    </section>
                </figure>
                <figure className="bg-gray-200 flex flex-col items-center mb-8 rounded-[15px]">
                    <img className="w-[60%] p-9" src="/Tortas.png" alt="" />
                    <h3 className="text-[35px]">Tortas</h3>
                    <section className="flex flex-col items-center gap-5">
                        <p className="text-[20px]">Deliciosas Tortas</p>
                        <a className="bg-red-700 p-2 text-[20px] rounded-[13px] text-white mb-4" href="#">Add car</a>    
                    </section>
                </figure>
            </main>  
        </>
    )
}