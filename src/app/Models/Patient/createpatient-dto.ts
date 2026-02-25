export interface CreatePatientDto {
    PatientId?: number,
    PatientName: string;
    Gender: string;
    DateOfBirth: string;
    PatientType: string;
    Address: string;
    City: string;
    PhoneNumber: string;
    PostalCode: string;
    AppointmentDate: string;
}