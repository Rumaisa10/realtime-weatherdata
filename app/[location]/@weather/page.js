import WeatherComponent from "@/components/Weather";

export default async function Temperature({ params, searchParams }) {
  const { location } = await params;
  const { latitude, longitude } = await searchParams;

  return <WeatherComponent lat={latitude} lon={longitude}></WeatherComponent>;
}
