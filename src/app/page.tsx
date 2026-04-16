import HomeHeader from "./components/HomeHeader";
import HomeMenu from "./components/HomeMenu";

export default function Home() {
  return (
    <>
      <HomeHeader title={"Lanchonete da Vi"} description={"A Melhor da Cidade!"} />
      <HomeMenu />
    </>
  );
}
