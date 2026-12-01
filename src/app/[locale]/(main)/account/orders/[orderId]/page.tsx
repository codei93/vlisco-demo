import { OrderPage } from "@/components/vlisco/shopping-flow";

type Props = { params: Promise<{ orderId: string }> };

export default async function Page({ params }: Props) {
  const { orderId } = await params;
  return <OrderPage id={orderId} />;
}
