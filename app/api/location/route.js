import { getLocations } from "./location-util";

export async function GET() {
  const locations = await getLocations();
  return Response.json(locations);
}
