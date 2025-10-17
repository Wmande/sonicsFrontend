"use client";
import Head from "next/head";
import { useEffect } from "react";
import '../app/globals.css'
import '../app/animate.css'
import Sliderr from "../pages/slider";
import Side from "../pages/components/side.js";
import LatestScores from "../pages/scoresCut";
import Standings from "../pages/standings";
import Gallerio from "../pages/events/event2";
import About from "../pages/events/event3";
import Footer from "../pages/components/footer";
import Glove from "../pages/components/glove";
import Top from "../pages/components/top";
import Bot from "../pages/components/bottom";

// ✅ Fixed AdUnit component
const AdUnit = ({ slot, format = "auto", style = { display: "block" } }) => {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.log("AdSense error:", err);
    }
  }, []);

  return (
    <div className="my-8 text-center">
      <ins
        className="adsbygoogle"
        style={style}
        data-ad-client="ca-pub-8434155856469742"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
};

const CityHoopsLanding = () => {
  return (
    <>
      <div className="z-50 sticky top-0 bg-gray-100"><Top/></div>
      <Side/>
      <Head>
        <title>Bungoma Basketball League</title>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Join the Bungoma Basketball League – Competitive basketball, upcoming games, scores, and team standings." />

        {/* ✅ Load AdSense script once */}
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8434155856469742"
     crossorigin="anonymous"></script>
      </Head>

      <main className="bg-gray-100 text-gray-900">

        {/* Hero Banner */}
        <section className="w-full bg-white">
          <div className="w-full">
            <img
              src={"/large.jpeg"}
              alt="Bungoma Basketball Banner"
              className="w-full h-auto object-cover sm:max-h-[800px] lg:max-h-[600px]"
            />
          </div>
        </section>

        {/* Ad Unit 1 - After Hero Banner */}
        <AdUnit slot="9118400249" />

        <section id="games" className="py-16 bg-gray-100">
          <div className="max-w-7xl mx-auto text-center">
            <Sliderr/>
          </div>
        </section>

        <section id="scores" className="py-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Latest Scores</h2>
            <LatestScores/>
          </div>
        </section>

        {/* Ad Unit 2 */}
        <AdUnit slot="3718911519" />

        <section id="standings" className="py-16 bg-gray-100">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Standings</h2>
            <Standings/>
          </div>
        </section>

        <section className="py-8 max-w-7xl mx-auto">
          <Gallerio/>
        </section>

        {/* Ad Unit 3 */}
        <AdUnit slot="2405829843" />

        <section className="py-8 max-w-7xl mx-auto" id="about">
          <About/>
        </section>

        <section className="py-16 text-center">
          <Glove/>
        </section>

        {/* Ad Unit 4 */}
        <AdUnit 
          slot="9217638447"
          format="rectangle"
          style={{ display: "block", textAlign: "center" }}
        />

        <section id="contact">
          <Footer/>
        </section>
      </main>
      <Bot/>
    </>
  );
};

export default CityHoopsLanding;
