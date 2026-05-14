export interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  content: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Ninda Aryani",
    role: "Regular Customer",
    rating: 5,
    content: "Tempat favorit buat ngerjain tugas kantor. Kopi susunya pas, gak terlalu manis, dan yang paling penting suasananya tenang banget. Gak ada pengamen yang masuk jadi bisa fokus.",
  },
  {
    id: 2,
    name: "Panji Bayu Wibowo",
    role: "Coffee Enthusiast",
    rating: 5,
    content: "V60-nya juara! Beans-nya fresh dan baristanya ngerti banget cara jelasin profil rasanya. Cocok banget buat yang nyari ketenangan sambil nikmatin kopi kualitas tinggi.",
  },
  {
    id: 3,
    name: "Fizry Muiz",
    role: "Freelancer",
    rating: 5,
    content: "Salah satu cafe paling estetik di kota ini. Interiornya dark tapi cozy, wifi kenceng, dan stopkontak ada di mana-mana. Bener-bener sanctuary buat WFC.",
  },
];
