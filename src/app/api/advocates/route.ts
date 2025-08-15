import { NextRequest } from "next/server";
import { advocateData } from "../../../db/seed/advocates";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const searchTerm = searchParams.get('search')?.toLowerCase() || '';

  // Uncomment this line to use a database
  // const data = await db.select().from(advocates);

  let data = advocateData.map((advocate, index) => ({
    id: (index + 1).toString(),
    firstName: advocate.firstName,
    lastName: advocate.lastName,
    city: advocate.city,
    degree: advocate.degree,
    specialties: advocate.specialties,
    yearsOfExperience: advocate.yearsOfExperience,
    phoneNumber: advocate.phoneNumber.toString(),
  }));

  // Filter data based on search term
  if (searchTerm) {
    data = data.filter((advocate) => {
      const searchableFields = [
        advocate.firstName.toLowerCase(),
        advocate.lastName.toLowerCase(),
        advocate.city.toLowerCase(),
        advocate.degree.toLowerCase(),
        advocate.yearsOfExperience.toString().toLowerCase(),
        ...advocate.specialties.map((s) => s.toLowerCase()),
      ];

      return searchableFields.some((field) => field.includes(searchTerm));
    });
  }

  return Response.json({ data });
}
