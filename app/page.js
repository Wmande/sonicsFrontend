import Hoops from '../pages/hoops';
import Nav from '../pages/components/navhoops';
import Nav2 from '../pages/components/navhoops2';
import Front from '../pages/front';
import Hoza from '../pages/hoza';
import './globals.css';
import './vgs.css';
import CursorFollower from '@/pages/components/CursorFollower';
import Footer from '../pages/components/footer';



export default function Home() {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center bg-no-repeat sm:bg-cover bg-fixed hah"
      style={{
        backgroundImage: `url('prop2.jpg')`, // Replace with your image path
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-transparent bg-opacity-40 sm:bg-opacity-30 z-0" />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <CursorFollower />

        {/* Navigation Bar */}
        <div className="z-50 w-full">
          <Nav />
        </div>

        {/* Secondary Navigation */}
        <div className="w-full px-2 z-50">
          <Nav2 />
        </div>
        {/* Front Component */}
        <div className="w-full flex-grow">
          <Front />
        </div>

        {/* Hoops Component */}
        <div className="relative z-0">
          <Hoops />
        </div>

        {/* Hoza Section */}
        <section className="my-[150px] mb-4 bg-transparent relative z-0 w-full h-[600px] sm:h-[500px] lg:h-[700px]">
          <Hoza />
        </section>

        {/* Footer */}
        <section>
          <Footer />
        </section>
      </div>
    </div>

  );
}