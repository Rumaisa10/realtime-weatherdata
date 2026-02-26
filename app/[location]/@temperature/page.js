import TemperatureComponent from "@/components/Temperature";

export default async function Temperature({ params, searchParams }) {
  const { location } = await params;
  const { latitude, longitude } = await searchParams;

  return (
    <TemperatureComponent lat={latitude} lon={longitude}></TemperatureComponent>
  );
}
