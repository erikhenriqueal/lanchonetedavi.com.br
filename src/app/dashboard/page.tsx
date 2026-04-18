import FinishOrderButton from "@/components/FinishOrderButton";
import HomeHeader from "@/components/HomeHeader";
import HomeMenu from "@/components/HomeMenu";

export default function Home() {
  const orderItems = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  return (
    <>
      {orderItems.length ? <FinishOrderButton length={orderItems.length} /> : null}
      <HomeHeader title={"Lanchonete da Vi"} description={"A Melhor da Cidade!"} />
      <HomeMenu />
    </>
  );
}
