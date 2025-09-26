// import React from "react";
// import Header from "../shared/Header";
// import HeroBanner from "../shared/HeroBanner";
// import CategoryGrid from "../shared/CategoryGrid";
// import ProductStrip from "../shared/ProductStrip";
// import Footer from "../shared/Footer";

// export default function Home() {
//   return (
//     <>
//       <Header />
//       <main className="container">
//         <HeroBanner />
//         <section style={{ marginTop: 20 }}>
//           <CategoryGrid />
//         </section>

//         <section style={{ marginTop: 28 }}>
//           <h2 className="section-title">Popular near you</h2>
//           <ProductStrip />
//         </section>
//       </main>
//       <Footer />
//     </>
//   );
// }


import React from "react";
import HeroBanner from "../shared/HeroBanner";
import CategoryGrid from "../shared/CategoryGrid";
import ProductStrip from "../shared/ProductStrip";

export default function Home() {
  return (
    <main className="container">
      <HeroBanner />
      <section className="mt-6">
        <CategoryGrid />
      </section>
      <section className="mt-8">
        <h2 className="section-title">Popular near you</h2>
        <ProductStrip />
      </section>
    </main>
  );
}
