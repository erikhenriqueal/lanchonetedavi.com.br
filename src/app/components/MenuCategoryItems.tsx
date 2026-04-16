import MenuItemCard from "./MenuItemCard";

export default function MenuCategoryItems({ title }: { title: string }) {
  const categoryItems = [
    {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    }, {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    }, {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    }, {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    }, {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    }, {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    }, {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    }, {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    }, {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    }, {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    }, {
      label: "X-Burger",
      description: "Delicioso hambúrguer artesanal com queijo, alface, tomate e molho especial.",
      price: "R$ 19,90"
    },
  ]
  return (
    <div className="w-full">
      <div className="w-full h-0.5 bg-foreground-silence"></div>
      <div>
        <h2 className="text-xl font-bold my-4">{title}</h2>
      </div>
      <div className="w-full grid grid-cols-[repeat(auto-fit,minmax(0,24rem))] justify-center gap-4">
        {
          categoryItems.map((item, i) => (
            <MenuItemCard
              key={i}
              label={item.label}
              description={item.description}
              price={item.price}
            />
          ))
        }
      </div>
    </div>
  );
}