export interface FilmDirectorPostDTO {
    firstName: string | null;
    lastName: string | null;
    dateOfBirth: string | null; // Use 'string' to match the C# 'string?' type for date input
    averageRating: number;
}