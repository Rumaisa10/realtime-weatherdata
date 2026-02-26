import { getLocationByName } from "../location-util";

export async function GET(request, { params }) {
  const { name } = await params;

  const location = await getLocationByName(name);
  return Response.json(location);
}
