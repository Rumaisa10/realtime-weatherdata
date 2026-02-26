import AQIComponent from "@/components/AQI";

export default async function Aqi({ params, searchParams }) {
  const { location } = await params;
  const { latitude, longitude } = await searchParams;
  return <AQIComponent lat={latitude} lon={longitude}></AQIComponent>;
}
