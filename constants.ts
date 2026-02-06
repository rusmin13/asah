import { Subject } from './types';

export interface WordData {
  word: string;
  clue: string;
}

export const FALLBACK_WORDS_BY_SUBJECT: Record<Subject, WordData[]> = {
  [Subject.IPA]: [
    { word: "Matahari", clue: "Benda langit yang menjadi pusat tata surya kita." },
    { word: "Tumbuhan", clue: "Makhluk hidup yang bisa membuat makanannya sendiri." },
    { word: "Hewan", clue: "Makhluk hidup yang membutuhkan makanan dari makhluk lain." },
    { word: "Air", clue: "Zat cair yang penting untuk kehidupan." },
    { word: "Udara", clue: "Campuran gas yang kita hirup untuk bernapas." },
    { word: "Planet", clue: "Benda langit yang mengorbit bintang." },
    { word: "Bulan", clue: "Satelit alami yang mengelilingi Bumi." },
    { word: "Fotosintesis", clue: "Proses tumbuhan membuat makanan dengan bantuan cahaya." },
    { word: "Ekosistem", clue: "Hubungan timbal balik antara makhluk hidup dan lingkungannya." },
    { word: "Gravitasi", clue: "Gaya yang membuat semua benda jatuh ke bawah." },
  ],
  [Subject.IPS]: [
    { word: "Peta", clue: "Gambaran permukaan bumi pada bidang datar." },
    { word: "Gunung", clue: "Bentuk muka bumi yang menjulang tinggi." },
    { word: "Sungai", clue: "Aliran air yang besar dan memanjang." },
    { word: "Presiden", clue: "Kepala negara dan pemerintahan di Indonesia." },
    { word: "Pahlawan", clue: "Orang yang berjasa besar bagi bangsa dan negara." },
    { word: "Museum", clue: "Tempat menyimpan benda-benda bersejarah." },
    { word: "Pasar", clue: "Tempat terjadinya kegiatan jual beli." },
    { word: "Benua", clue: "Daratan yang sangat luas di permukaan bumi." },
    { word: "Proklamasi", clue: "Pernyataan kemerdekaan suatu negara." },
    { word: "Sejarah", clue: "Ilmu yang mempelajari peristiwa masa lalu." },
  ],
  [Subject.BAHASA_INDONESIA]: [
    { word: "Puisi", clue: "Karya sastra yang terikat oleh irama dan rima." },
    { word: "Paragraf", clue: "Kumpulan beberapa kalimat yang saling berhubungan." },
    { word: "Cerpen", clue: "Cerita pendek yang fokus pada satu tokoh dan konflik." },
    { word: "Kamus", clue: "Buku yang berisi daftar kata dan artinya." },
    { word: "Kalimat", clue: "Gabungan kata yang memiliki arti." },
    { word: "Dongeng", clue: "Cerita khayalan yang tidak benar-benar terjadi." },
    { word: "Majas", clue: "Gaya bahasa untuk membuat kalimat lebih hidup." },
    { word: "Huruf", clue: "Lambang bunyi dalam bahasa." },
    { word: "Membaca", clue: "Kegiatan melihat tulisan dan mengerti isinya." },
    { word: "Menulis", clue: "Kegiatan menuangkan pikiran dalam bentuk tulisan." },
  ],
  [Subject.BAHASA_INGGRIS]: [
    { word: "Apple", clue: "A red or green fruit that keeps the doctor away." },
    { word: "School", clue: "A place where children go to learn." },
    { word: "Book", clue: "Something you read with many pages." },
    { word: "Water", clue: "A clear liquid that you drink." },
    { word: "Teacher", clue: "A person who teaches students in a school." },
    { word: "Family", clue: "A group of people including parents and children." },
    { word: "House", clue: "A building where people live." },
    { word: "Friend", clue: "A person you like and enjoy being with." },
    { word: "Happy", clue: "Feeling or showing pleasure or contentment." },
    { word: "Morning", clue: "The early part of the day, from sunrise to noon." },
  ],
};