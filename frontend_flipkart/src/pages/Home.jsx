import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import CategoryPanel from "../components/home/CategoryPanel";
import ProductList from "../components/home/ProductList";
import Banner from "../components/home/Banner";

const Home = () => {
  return (
    <>
      <Navbar />
      <CategoryPanel />
      <Banner />
      <ProductList />
      <Footer />
    </>
  );
};

export default Home;
