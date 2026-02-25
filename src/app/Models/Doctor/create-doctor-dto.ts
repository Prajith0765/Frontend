export interface CreateDoctorDto {
  Name: string;
  Gender: string;
  DateOfBirth: string;     // Use string (ISO format) for DateTime
  Specialization: string;
  Experience: number;      // byte in C# → number in TypeScript
  PhoneNumber: string;
  Email: string;
  Address: string;
  City: string;
  PostalCode: string;
  Description: string;
}