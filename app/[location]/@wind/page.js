import WindComponent from "@/components/Wind";
export default async function Wind({ params, searchParams }) {
  const { location } = await params;
  const { latitude, longitude } = await searchParams;

  return <WindComponent lat={latitude} lon={longitude}></WindComponent>;
}
