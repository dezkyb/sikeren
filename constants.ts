import { Lecturer, LecturerStatus, Assignment, ScheduleEntry } from './types';

export const LECTURERS_DATA: Lecturer[] = [
  {
    id: 1,
    name: "Muhammad Ali Buchari, M.T.",
    title: "Kewirausahaan",
    photoUrl: "https://picsum.photos/id/1005/200/200",
    status: LecturerStatus.Available,
    email: "budi.s@unsri.ac.id",
    phone: "0812-3456-7890",
  },
  {
    id: 2,
    name: "Akhiar Wista Arum, M.Kom.",
    title: "Kapita Selekta",
    photoUrl: "https://picsum.photos/id/1027/200/200",
    status: LecturerStatus.Busy,
    email: "siti.a@unsri.ac.id",
    phone: "0812-1122-3344",
  },
  {
    id: 3,
    name: "Ghita Athalina, B.Eng., M.Eng.",
    title: "Antarmuka & Periferal",
    photoUrl: "https://picsum.photos/id/1074/200/200",
    status: LecturerStatus.Available,
    email: "eka.k@unsri.ac.id",
    phone: "0813-5555-6666",
  },
  {
    id: 4,
    name: "Ghita Athalina, B.Eng., M.Eng.",
    title: "Praktikum Antarmuka & Periferal",
    photoUrl: "https://picsum.photos/id/1084/200/200",
    status: LecturerStatus.Offline,
    email: "rina.s@unsri.ac.id",
    phone: "0815-7777-8888",
  },
  {
    id: 5,
    name: "Iman Saladin B. Azhar, S.Kom., M.M.S.I.",
    title: "Interaksi Manusia & Komputer",
    photoUrl: "https://picsum.photos/id/64/200/200",
    status: LecturerStatus.Busy,
    email: "ahmad.p@unsri.ac.id",
    phone: "0812-9988-7766",
  },
  {
    id: 6,
    name: "Adi Hermansyah, M.T.",
    title: "Manajemen Pusat Data",
    photoUrl: "https://picsum.photos/id/342/200/200",
    status: LecturerStatus.Available,
    email: "dewi.l@unsri.ac.id",
    phone: "0821-4321-8765",
  },
  {
    id: 7,
    name: "Nurul Afifah, M.Kom.",
    title: "Komunikasi Jaringan & Komputer",
    photoUrl: "https://picsum.photos/id/237/200/200",
    status: LecturerStatus.Offline,
    email: "nova.e@unsri.ac.id",
    phone: "0813-1234-5678",
  },
  {
    id: 8,
    name: "Dr. Ade Iriani Sapitri, M.Kom.",
    title: "Deep Learning",
    photoUrl: "https://picsum.photos/id/1/200/200",
    status: LecturerStatus.Available,
    email: "rahmat.h@unsri.ac.id",
    phone: "0811-2233-4455",
  },
  {
    id: 9,
    name: "Dr. Ahmad Zarkasi, M.T.",
    title: "Sistem Tertanam",
    photoUrl: "https://picsum.photos/id/2/200/200",
    status: LecturerStatus.Busy,
    email: "fitriani@unsri.ac.id",
    phone: "0812-3344-5566",
  },
  {
    id: 10,
    name: "Huda Ubaya, S.T., M.T.",
    title: "Kontrol Sekuensial",
    photoUrl: "https://picsum.photos/id/3/200/200",
    status: LecturerStatus.Offline,
    email: "rizky.a@unsri.ac.id",
    phone: "0813-4455-6677",
  },
  {
    id: 11,
    name: "Anggun Islami,聽M.Kom.",
    title: "Citra Biomedik",
    photoUrl: "https://picsum.photos/id/4/200/200",
    status: LecturerStatus.Available,
    email: "andi.w@unsri.ac.id",
    phone: "0815-6677-8899",
  },
];

export const WEEKLY_SCHEDULE: { [key: string]: ScheduleEntry[] } = {
  Senin: [
    { lecturerId: 1, time: "08:00 - 09:40", room: "Ruang D3.3" },
    { lecturerId: 2, time: "10:30 - 12:10", room: "Ruang D2.3" },
  ],
  Selasa: [
    { lecturerId: 8, time: "08:00 - 10:30", room: "Ruang D1.3" },
    { lecturerId: 9, time: "08:00 - 10:30", room: "Ruang B2.7" },
    { lecturerId: 10, time: "10:30 - 13:50", room: "Ruang B2.7" },
  ],
  Rabu: [
    { lecturerId: 3, time: "08:00 - 10:30", room: "Ruang Advancing" },
    { lecturerId: 4, time: "10:30 - 13:00", room: "Ruang Advancing" },
  ],
  Kamis: [{ lecturerId: 5, time: "10:30 - 13:50", room: "Ruang D1.3" }],
  Jumat: [
    { lecturerId: 6, time: "08:00 - 10:30", room: "Ruang B1.1" },
    { lecturerId: 11, time: "09:00 - 10:40", room: "Ruang F2.2" },
    { lecturerId: 7, time: "10:30 - 11:40", room: "Ruang D3.3" },
  ],
};

export const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

export const ASSIGNMENTS_DATA: { [key: number]: Assignment[] } = {
  1: [
    { title: "Tugas 1: Business Model Canvas", description: "Buatlah Business Model Canvas (BMC) untuk ide bisnis startup yang Anda usulkan. Fokus pada 9 blok utama.", dueDate: "20 Oktober 2024" },
    { title: "Tugas 2: Analisis Pasar & Kompetitor", description: "Lakukan analisis mendalam mengenai target pasar dan kompetitor utama untuk ide bisnis Anda.", dueDate: "5 November 2024" },
  ],
  5: [
    { title: "Tugas 1: Analisis Usability Heuristics", description: "Pilih sebuah aplikasi mobile atau website, lalu lakukan analisis berdasarkan 10 prinsip usability heuristics dari Jakob Nielsen.", dueDate: "25 Oktober 2024" },
  ],
  8: [
    { title: "Tugas Proyek: Implementasi CNN", description: "Implementasikan sebuah model Convolutional Neural Network (CNN) untuk klasifikasi gambar menggunakan dataset CIFAR-10.", dueDate: "15 Desember 2024" },
  ]
};