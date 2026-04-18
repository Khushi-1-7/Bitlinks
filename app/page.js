import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";


const poppins = localFont({
  src:"./fonts/font.ttf",
  variable: "--font-poppins",
  weight:"100 900",
});

export default function Home() {
  return (
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className=" flex flex-col items-center justify-center gap-4">
          <p className={`text-3xl font-bolder ${poppins.className} `}>The best URL shortener in the Market</p>
          <p className="px-26 text-md">
            We are the most straightforward url shortener in the world. Most of the url shorteners track you or ask your details for login. We understand your needs and hence we have created this URL shortener
          </p>
          <div className='flex justify-start w-full px-24 text-white gap-2'>
                <Link href="/shorten"><button className='bg-purple-500 py-2 px-5 rounded-lg font-bold'>Try Now</button></Link>
                <Link href="/github"><button className='bg-purple-500 py-2 px-5 rounded-lg font-bold'>Github</button></Link>
            </div>
        </div>

        <div className="flex justify-start relative">
          <Image className="mix-blend-darken" alt="img" src={"/vector.jpg"} fill={true}/>

        </div>

      </section>
    </main>
  );
}
