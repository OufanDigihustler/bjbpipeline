import React, { useState, useEffect } from 'react';
import { 
  Building2, Users, FileSpreadsheet, BarChart3, LogOut, Plus, Trash2, Edit3, 
  CheckCircle, Clock, Filter, Download, AlertCircle, RefreshCw, ChevronRight, Menu, X, Shield, Lock, ArrowUpRight
} from 'lucide-react';

// ==========================================
// DATA RESMI CABANG & PEMASAR (KANWIL 1)
// ==========================================
const BRANCH_USERS = [
  { code: "0000", name: "Kantor Pusat" },
  { code: "0075", name: "KC BANDUNG BARAT" },
  { code: "0080", name: "KC BUAH BATU" },
  { code: "0014", name: "KC CIANJUR" },
  { code: "0023", name: "KC CIMAHI" },
  { code: "0052", name: "KC KABUPATEN SUKABUMI" },
  { code: "0003", name: "KC KARAWANG" },
  { code: "0078", name: "KC MAJALAYA" },
  { code: "0018", name: "KC PURWAKARTA" },
  { code: "0022", name: "KC SOREANG" },
  { code: "0008", name: "KC SUBANG" },
  { code: "0024", name: "KC SUCI" },
  { code: "0006", name: "KC SUKABUMI" },
  { code: "0114", name: "KC SUKAJADI" },
  { code: "0027", name: "KC TAMANSARI" },
  { code: "0001", name: "KC UTAMA BANDUNG" }
];

const INITIAL_MARKETERS = {
  "0000": [{ name: "Admin Pusat", role: "Administrator" }],
  "0075": [
    { name: "MEILANA RAHMAWATI", role: "Relationship Officer Konsumer" },
    { name: "ARRIE WAHYU N", role: "Relationship Officer Konsumer" },
    { name: "CHARISSA MAHARANI A", role: "Relationship Officer Konsumer" },
    { name: "ANISA FITRIANINGSIH", role: "Relationship Officer Konsumer" },
    { name: "INTAN NURYULIANA AN", role: "Relationship Officer Konsumer" },
    { name: "AYU SITI NURAENI", role: "Relationship Officer Konsumer" },
    { name: "RESA DEA FEBRIANE", role: "Relationship Officer Konsumer" },
    { name: "ANITA", role: "Relationship Officer Konsumer" },
    { name: "MUHAMMAD HAFID F", role: "Relationship Officer Konsumer" },
    { name: "ASEP SOMANTRI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "GEOVANI HENING PITRAULI S", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "YONA RENANTI DESTRIA P", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "RIKE REPUBLIK", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "ALDI PRAYUDA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "HERDIANA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "EFA SURYA NUR ALAM", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "MAYA INDRASARI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "CITRA SALEHA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "DIKI IRAWAN", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "MOHAMMAD RISSAMSI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "MUHAMMAD DANI NUGRAHA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "CECEP DODI WIJAYA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "TEGUH YOGASUARA R", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "GRANTIKA GALIH P", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "YANI NURHAYANI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0080": [
    { name: "RATU GUSTINI NURJAN", role: "Relationship Officer Konsumer" },
    { name: "MUTIAH", role: "Relationship Officer Konsumer" },
    { name: "AMELIA NADIA DAMAYANTI", role: "Relationship Officer Konsumer" },
    { name: "ACHMAD MAULANA YUSUF", role: "Relationship Officer Konsumer" },
    { name: "MOCH RENDI TRIANA", role: "Relationship Officer Konsumer" },
    { name: "NATASHA ASMARANDINA", role: "Relationship Officer Konsumer" },
    { name: "WAHYUNI SRI RAHAYU", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "HENI MULYANI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "JULIYANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "LISTIANA SULASTRI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ARIE AGUSTIAN", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "AYU WULANDARI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0014": [
    { name: "PUSPA HYGEA AULIA", role: "Relationship Officer Konsumer" },
    { name: "IKBAL M. IBRAHIM", role: "Relationship Officer Konsumer" },
    { name: "SELLY APRILIYANTI HERDIYANI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "DANI GUNANSYAH F", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "AYLA SOFIANA MARISCA R", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "DIMAS PRASETYA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "WENDA RACHMAN", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "IKA WAHYUNI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "DIAN AGUSTIAN", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ERRY ROBYANSYAH", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "RIKI PUSPITA MEDAL", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "MUHAMAD ILHAM NUR FALAH", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "HASANUDIN", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "BUDI AGUNG SANTOSA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "WANDONO CATUR", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "R. IGAR SURYAEKAPUTRA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0023": [
    { name: "HIRAQI AL MUCHTEN", role: "Relationship Officer Konsumer" },
    { name: "FEBRINA AYUNA SAFITRI", role: "Relationship Officer Konsumer" },
    { name: "ALVINA PUJI ASTUTI", role: "Relationship Officer Konsumer" },
    { name: "NITA ANDRIANA KUSWA", role: "Relationship Officer Konsumer" },
    { name: "ANGGI DAMAYANTI", role: "Relationship Officer Konsumer" },
    { name: "DARIS ANGGI", role: "Relationship Officer Konsumer" },
    { name: "RIA FITRIANI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "SONNY MULYADI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "AHMAD NUGRAHA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ELIA HAYATININGSIH", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "VIDY HAMBARWATI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "WULAN SITI ROHMAH", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "HENDRA NURDIANSYAH", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ANDREAS ANDRI SATMONO", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0052": [
    { name: "AGNES GANEVIA", role: "Relationship Officer Konsumer" },
    { name: "RARAS TRESNA FEBRIA", role: "Relationship Officer Konsumer" },
    { name: "ELIZABETH MARLENDA", role: "Relationship Officer Konsumer" },
    { name: "NAUFAL ZAENUL ARIPIN", role: "Relationship Officer Konsumer" },
    { name: "SUNARYA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "MUGI WINA FADILLA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "WILDAN JULIANSYAH", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "RIKA MUSTIKAWATI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "WILLY SUTEJA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "SAKINAH", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "ALI ROHMAN", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "YENI AMELIA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "MELLA NOORLAELA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "RESA YULIAN ANDRIANI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "EDI JUNAEDI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "RISRIS NOVIASARI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "NIDA ROCHMAYANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "YOSSI PRASETIYO", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ANDIKA SUPERMAS", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "YOGA OLGIVANA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ITA DUWINIATI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0003": [
    { name: "FIRMAN HARDI KUSNADI", role: "Relationship Officer Konsumer" },
    { name: "ROSSY ROSALINA", role: "Relationship Officer Konsumer" },
    { name: "MAYANG RESIA KA", role: "Relationship Officer Konsumer" },
    { name: "INDAH KAMILAH NURUL SYIFA", role: "Relationship Officer Konsumer" },
    { name: "RENNY ANGGRAENI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "FANJI MUHARYSHA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "WIWIN WIDIAWATI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "VERONICA SEPTINAWATI T", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "ZAENAL ABIDIN", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "FEBRI PAKPAHAN", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "DIKI FITRIADI IRAWAN", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "VERLI RISKI SUTARI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "SUCI AMELIA INTANI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "DEWI FAJAR K", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "HERU HERMAWAN", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "NITA MERLINA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "MENASKHI PERDANA PUTRA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "TATANG KURNIA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "NIKA JANUAR", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0078": [
    { name: "ISMI LANDASWATI", role: "Relationship Officer Konsumer" },
    { name: "RUSWANTO", role: "Relationship Officer Konsumer" },
    { name: "LIES ANGGI PUSPITA", role: "Relationship Officer Konsumer" },
    { name: "RENI ROHITASARI", role: "Relationship Officer Konsumer" },
    { name: "RIZQI GUMILANG", role: "Relationship Officer Konsumer" },
    { name: "YURISKE SOFYANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "HANI HARYATI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "FOENI OCTAVIANI R", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "POPPY CHOERUNNISA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "SISKA AFIANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "SATRIA HERDIYA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "PIPIT OKTAVIA HASTUTI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "HERMAWAN SETIAWAN", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "YULIA SAVITRI WIDIAWATI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "BATARI PERMATA MALAYENI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0018": [
    { name: "VINA VIRNANDA", role: "Relationship Officer Konsumer" },
    { name: "NANAN HASANAH", role: "Relationship Officer Konsumer" },
    { name: "NURWINA MEGA NINGRUM", role: "Relationship Officer Konsumer" },
    { name: "MAYA PURNAMASARI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "RESTY LARAS PRAWESTI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "SENDI YUSTANTI ASRI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "MEGA AGUSTINA AFANDI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "RIZQY ISMAN", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "SUSI FEBRI SUSANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "R. ANKA RUCITA SUMAGA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "NOVAN PAHLAVI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0022": [
    { name: "SANTI PUSPA DEWI", role: "Relationship Officer Konsumer" },
    { name: "FARAH GALARINA KHADIJA", role: "Relationship Officer Konsumer" },
    { name: "GIOVANI ANGGASTA", role: "Relationship Officer Konsumer" },
    { name: "RA DWI UTAMI WIDYAWATI", role: "Relationship Officer Konsumer" },
    { name: "ADE IRVAN HERDIANA", role: "Relationship Officer Konsumer" },
    { name: "ANGGI PRIMADITA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "SITA ISRINA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "KARINA HENDRAYANI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "IMANIAR PRIHANDINI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "DEWI ARIANI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "ERLIN SUSANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "ELIS DARMAWATI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "RACHMAT ROSADI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "IMAS MASLIAH SRI MULYANI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "SUSAN FITRIANI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "NESIA WIDIANINGSIH", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "RIDWAN TAUFIK RENALDI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "RISKI AMANDA PUTRI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ERWIN GUNAWAN", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "AULIA ZAKIAH FIRDAUS", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0008": [
    { name: "RISMA JAYANTI", role: "Relationship Officer Konsumer" },
    { name: "ILHAM NUR ZAWAHIRIL", role: "Relationship Officer Konsumer" },
    { name: "ANITA LESTARIE", role: "Relationship Officer Konsumer" },
    { name: "SITI DESYA LUTHFIANI", role: "Relationship Officer Konsumer" },
    { name: "MUMU SULAEMAN", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "BUDI SULISTYO", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "ROBBY YUNIARTO", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "TANTAN RAHMATULLAH", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "NOVIANI RAHAYU", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "RAKA GILANG UTAMA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "SANTI ARYATI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "HARRY MULYANA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ASEP CAHYA GUMILAR", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "DINA KARTIKASARI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "TIO NASTASIA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "LIA CAROLINA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ANGGRI WIDIANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0024": [
    { name: "LEVANA PUTRI ADINDA", role: "Relationship Officer Konsumer" },
    { name: "ANISSA AGUSTINA NUR", role: "Relationship Officer Konsumer" },
    { name: "RADEN TRESSA AMELIA", role: "Relationship Officer Konsumer" },
    { name: "NADYA ANDES ELSANDR", role: "Relationship Officer Konsumer" },
    { name: "NIKE RACHMAWATI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "JAJANG NURJAMAN", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "DINY JULIAN", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "FEBBY LEOLITA GUSTINI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "ANGGA DWI PERMADI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "KEN UMA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "YANNE KARTIKA P", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "WASITO UTOMO", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "DILLA FAJRIANI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ERNA ROSYA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "SONY SANTOSO", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0006": [
    { name: "ANA SULISTIYANTI SANUSI", role: "Relationship Officer Konsumer" },
    { name: "IMRAN ZALKARNAEN", role: "Relationship Officer Konsumer" },
    { name: "MIRA ROMEIDA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "INDRIANI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "DINI FEBRIANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "RULLY KUSWANDY", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "HILDA EKAWATI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "KRISTI SUSENDRA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0114": [
    { name: "RINJANI FAJAR PUTRI", role: "Relationship Officer Konsumer" },
    { name: "GITA TRESNA SAKTI", role: "Relationship Officer Konsumer" },
    { name: "SRI ASTUTI DAMAYANT", role: "Relationship Officer Konsumer" },
    { name: "ADHY MAULANA SOFYAN", role: "Relationship Officer Konsumer" },
    { name: "RIFA ABDUL ROHMAN", role: "Relationship Officer Konsumer" },
    { name: "WIDYA NOVIANSIH", role: "Relationship Officer Konsumer" },
    { name: "EVI ARIYANI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "ADRIAN NUUR RAKHMAT", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "RESTI JULIANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "AULIA HASAN SUMANTRI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ARIYADI MUHAMAD", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0027": [
    { name: "IVI SHAVINA RACHMAN", role: "Relationship Officer Konsumer" },
    { name: "MUHAMMAD RIZKI FAUZ", role: "Relationship Officer Konsumer" },
    { name: "HARISYA AUFA", role: "Relationship Officer Konsumer" },
    { name: "THENNY YANNEARY", role: "Relationship Officer Konsumer" },
    { name: "RESSA RACHELLIA PERMATA", role: "Relationship Officer Konsumer" },
    { name: "RIZKYTA PUTERI NAYOLA", role: "Relationship Officer Konsumer" },
    { name: "NIRA ERNAWATI", role: "Relationship Officer Konsumer" },
    { name: "IRA MARIAH SUCIATY", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "YULIA DAMAYANTI MA RUF", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "HABSAH QODARIYAH", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "DINDA AYU MAHARANI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "RIKA ANDRIANI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "MEGA FEFRIANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "AIRINA DESTIANI AZIZAH", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "BILLY", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "FITRIA HATULIMA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "LIZA ANGRAINI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "SETIA MANAH RESMINI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "TIA INDRIATI EKA GUSTINI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "POVIE AVIANTI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "NOVFAIZAL SURYAMIHARJA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "YULLI FITRIANTY", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "NURUL RAHMANINGRUM", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "MUCHAMAD DARINDRA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ],
  "0001": [
    { name: "IRA SEPTIARA", role: "Relationship Officer Konsumer" },
    { name: "ANITA OCTAVIANI", role: "Relationship Officer Konsumer" },
    { name: "TANISSA DWI SEPTIVYANI", role: "Relationship Officer Konsumer" },
    { name: "KARTIKA HADIANI PUTRI", role: "Relationship Officer Konsumer" },
    { name: "WINDU NAWANG MAULAN", role: "Relationship Officer Konsumer" },
    { name: "DIAR PRAHANDY", role: "Relationship Officer Konsumer" },
    { name: "RIRIN KADRIANI", role: "Relationship Officer Konsumer" },
    { name: "RATIEH PURNAMASARI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "NUR HERISTIOWATI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "ARIO PRASETIA KUSUMAH", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "TEDI YUSUP", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "SOPIAH SYAFITRI", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "MINNATHY FAJRINA", role: "Pemimpin Kantor Cabang Pembantu Tipe B" },
    { name: "EVI FERDIANI EFFENDIE", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "TITA KARYANI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "VENY EKA MAULIDHA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "RINA MARLYANA", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "DWI RUNI UTAMI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "TRI SAKSILA RIZKI RISMAN", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "PRIMA ARIO GUNTORO", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "ANASTASIA CINDRA BONAINGRATRI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "DAISIANY RUSDI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" },
    { name: "EKA MEGAWATI", role: "Pemimpin Kantor Cabang Pembantu Tipe A" }
  ]
};

const PRODUCTS = ["Tabungan", "Gebyar", "Boom", "Deposito", "Giro"];
const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

// Helper Format Rupiah (menangani nilai negatif untuk kekurangan target)
const formatRupiah = (val) => {
  if (!val && val !== 0) return "0";
  const strVal = String(val).trim();
  const isNegative = strVal.startsWith('-');
  const cleanStr = strVal.replace(/[^0-9]/g, '');
  const num = Number(cleanStr);
  if (isNaN(num)) return "0";
  const formatted = num.toLocaleString('id-ID');
  return isNegative && num > 0 ? `-${formatted}` : formatted;
};

const parseRupiah = (str) => {
  if (!str) return 0;
  const strVal = String(str).trim();
  const isNegative = strVal.startsWith('-');
  const num = Number(strVal.replace(/[^0-9]/g, ''));
  if (isNaN(num)) return 0;
  return isNegative ? -num : num;
};

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("App Error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-2xl shadow-xl max-w-md w-full text-center border border-red-100">
            <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">!</div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Terjadi Kesalahan Sistem</h2>
            <p className="text-sm text-slate-600 mb-6">Aplikasi mengalami kendala saat dimuat. Silakan muat ulang halaman.</p>
            <button 
              onClick={() => { localStorage.clear(); window.location.reload(); }}
              className="w-full py-3 bg-[#003366] text-white font-semibold rounded-xl hover:bg-[#002244] transition shadow-lg"
            >
              Reset & Muat Ulang Aplikasi
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <BjbPipelineApp />
    </ErrorBoundary>
  );
}

function BjbPipelineApp() {
  // Session State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('bjb_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState('input');

  const [marketersData, setMarketersData] = useState(() => {
    const saved = localStorage.getItem('bjb_pipeline_marketers_v5');
    return saved ? JSON.parse(saved) : INITIAL_MARKETERS;
  });

  // Targets State: Menyimpan angka (bisa negatif untuk kekurangan / minus, atau positif untuk achieved)
  const [targetsData, setTargetsData] = useState(() => {
    const saved = localStorage.getItem('bjb_pipeline_targets_v5');
    return saved ? JSON.parse(saved) : {};
  });

  const [pipelines, setPipelines] = useState(() => {
    const saved = localStorage.getItem('bjb_pipeline_data_v5');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('bjb_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('bjb_pipeline_marketers_v5', JSON.stringify(marketersData));
  }, [marketersData]);

  useEffect(() => {
    localStorage.setItem('bjb_pipeline_targets_v5', JSON.stringify(targetsData));
  }, [targetsData]);

  useEffect(() => {
    localStorage.setItem('bjb_pipeline_data_v5', JSON.stringify(pipelines));
  }, [pipelines]);

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('input');
  };

  const handleResetToDefaultMarketers = () => {
    if (window.confirm("Reset seluruh data pemasar kembali ke data referensi resmi Excel Kanwil 1?")) {
      setMarketersData(INITIAL_MARKETERS);
      localStorage.setItem('bjb_pipeline_marketers_v5', JSON.stringify(INITIAL_MARKETERS));
      alert("Data pemasar berhasil direset ke data referensi Excel!");
    }
  };

  if (!currentUser) {
    return <LoginPage onLogin={setCurrentUser} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans pb-20 md:pb-0">
      <header className="bg-[#003366] text-white shadow-lg sticky top-0 z-30 border-b-4 border-[#FDB813]">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#0066B3] rounded-xl flex items-center justify-center shadow border border-blue-400">
              <Building2 className="w-6 h-6 text-[#FDB813]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs uppercase tracking-wider text-[#FDB813] font-bold">bank bjb</span>
                <span className="text-xs bg-blue-900/80 px-2 py-0.5 rounded text-blue-200 font-mono">{currentUser.code}</span>
              </div>
              <h1 className="text-base md:text-lg font-extrabold tracking-tight truncate max-w-[200px] md:max-w-md">
                {currentUser.name}
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button 
              onClick={handleResetToDefaultMarketers}
              title="Reset Pemasar ke Excel"
              className="hidden lg:flex items-center space-x-1 text-xs bg-slate-800/60 hover:bg-slate-800 text-slate-200 px-3 py-2 rounded-lg transition border border-slate-700"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#FDB813]" />
              <span>Reset Data Pemasar</span>
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center space-x-1 bg-red-600/90 hover:bg-red-700 text-white px-3 py-2 rounded-xl text-xs font-semibold shadow transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>

        <div className="hidden md:block bg-[#002244] border-t border-blue-900/50">
          <div className="max-w-7xl mx-auto px-4 flex space-x-1 py-2">
            <button 
              onClick={() => setActiveTab('input')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${activeTab === 'input' ? 'bg-[#0066B3] text-white shadow' : 'text-blue-200 hover:bg-blue-950 hover:text-white'}`}
            >
              <FileSpreadsheet className="w-4 h-4 text-[#FDB813]" />
              <span>Input & Update Pipeline</span>
            </button>

            <button 
              onClick={() => setActiveTab('marketers')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${activeTab === 'marketers' ? 'bg-[#0066B3] text-white shadow' : 'text-blue-200 hover:bg-blue-950 hover:text-white'}`}
            >
              <Users className="w-4 h-4 text-[#FDB813]" />
              <span>Data Pemasar & Target Bulanan</span>
            </button>

            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${activeTab === 'dashboard' ? 'bg-[#0066B3] text-white shadow' : 'text-blue-200 hover:bg-blue-950 hover:text-white'}`}
            >
              <BarChart3 className="w-4 h-4 text-[#FDB813]" />
              <span>Dashboard & Analitik</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 mb-6">
        {activeTab === 'input' && (
          <PipelineInputTab 
            currentUser={currentUser} 
            marketersData={marketersData} 
            pipelines={pipelines} 
            setPipelines={setPipelines} 
          />
        )}

        {activeTab === 'marketers' && (
          <MarketersAndTargetsTab 
            currentUser={currentUser} 
            marketersData={marketersData} 
            setMarketersData={setMarketersData} 
            targetsData={targetsData} 
            setTargetsData={setTargetsData} 
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardTab 
            currentUser={currentUser} 
            marketersData={marketersData} 
            pipelines={pipelines} 
            targetsData={targetsData} 
          />
        )}
      </main>

      <nav aria-label="Navigasi Bawah Seluler" className="md:hidden fixed bottom-0 left-0 right-0 bg-[#002244] border-t border-blue-900/80 text-white z-40 shadow-2xl">
        <div className="grid grid-cols-3 h-16">
          <button 
            onClick={() => setActiveTab('input')}
            className={`flex flex-col items-center justify-center space-y-1 transition ${activeTab === 'input' ? 'bg-[#0066B3] text-[#FDB813]' : 'text-blue-200 hover:text-white'}`}
          >
            <FileSpreadsheet className="w-5 h-5" />
            <span className="text-[10px] font-medium">Pipeline</span>
          </button>

          <button 
            onClick={() => setActiveTab('marketers')}
            className={`flex flex-col items-center justify-center space-y-1 transition ${activeTab === 'marketers' ? 'bg-[#0066B3] text-[#FDB813]' : 'text-blue-200 hover:text-white'}`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[10px] font-medium">Pemasar & Target</span>
          </button>

          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center justify-center space-y-1 transition ${activeTab === 'dashboard' ? 'bg-[#0066B3] text-[#FDB813]' : 'text-blue-200 hover:text-white'}`}
          >
            <BarChart3 className="w-5 h-5" />
            <span className="text-[10px] font-medium">Dashboard</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

// ==========================================
// 1. LOGIN PAGE COMPONENT
// ==========================================
function LoginPage({ onLogin }) {
  const [selectedCode, setSelectedCode] = useState("0075");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const branch = BRANCH_USERS.find(b => b.code === selectedCode);
    if (!branch) {
      setError("Kantor Cabang tidak valid.");
      return;
    }

    if (password === selectedCode) {
      onLogin(branch);
    } else {
      setError("Password (Nomor Kode Cabang) salah. Silakan coba lagi.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002244] via-[#003366] to-[#0066B3] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-blue-100">
        <div className="bg-[#003366] p-6 text-center text-white relative border-b-4 border-[#FDB813]">
          <div className="w-16 h-16 bg-[#0066B3] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md border border-blue-400">
            <Building2 className="w-9 h-9 text-[#FDB813]" />
          </div>
          <span className="text-xs uppercase tracking-widest text-[#FDB813] font-bold">Monitoring Pipeline Sales</span>
          <h2 className="text-2xl font-black mt-1">bank bjb</h2>
          <p className="text-xs text-blue-200 mt-1">Kanwil I - Produk Dana</p>
        </div>

        <form onSubmit={handleLoginSubmit} className="p-6 md:p-8 space-y-5">
          {error && (
            <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-200 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Pilih Kantor Cabang</label>
            <div className="relative">
              <select 
                value={selectedCode}
                onChange={(e) => { setSelectedCode(e.target.value); setPassword(""); setError(""); }}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3] appearance-none"
              >
                {BRANCH_USERS.map(b => (
                  <option key={b.code} value={b.code}>
                    {b.code} - {b.name}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-3.5 pointer-events-none text-slate-500">▼</div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Password (Nomor Kode Cabang)</label>
            <div className="relative">
              <div className="absolute left-3.5 top-3.5 text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input 
                type="password" 
                inputMode="numeric"
                placeholder={`Masukkan kode ${selectedCode}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                required
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Hint: Gunakan nomor kode cabang yang dipilih (Contoh: {selectedCode})</p>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#003366] hover:bg-[#002244] text-white font-bold py-3.5 rounded-xl shadow-lg transition duration-200 flex items-center justify-center space-x-2 text-sm"
          >
            <span>Masuk Aplikasi</span>
            <ChevronRight className="w-4 h-4 text-[#FDB813]" />
          </button>
        </form>

        <div className="bg-slate-50 px-6 py-4 text-center border-t border-slate-100">
          <p className="text-[11px] text-slate-500">Sistem Pelaporan & Akuisisi Produk Dana bank bjb © 2026</p>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. INPUT & UPDATE PIPELINE TAB
// ==========================================
function PipelineInputTab({ currentUser, marketersData, pipelines, setPipelines }) {
  const isPusat = currentUser.code === "0000";

  const [selectedBranchCode, setSelectedBranchCode] = useState(isPusat ? "0075" : currentUser.code);
  const branchMarketers = marketersData[selectedBranchCode] || [];
  const [selectedMarketer, setSelectedMarketer] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formBranch, setFormBranch] = useState(selectedBranchCode);
  const [formCustomer, setFormCustomer] = useState("");
  const [formProduct, setFormProduct] = useState("Tabungan");
  const [formNominal, setFormNominal] = useState("");
  const [formMonth, setFormMonth] = useState("Januari");
  const [formStatus, setFormStatus] = useState("Pipeline");
  const [formNote, setFormNote] = useState("");

  useEffect(() => {
    if (branchMarketers.length > 0 && (!selectedMarketer || !branchMarketers.some(m => m.name === selectedMarketer))) {
      setSelectedMarketer(branchMarketers[0].name);
    } else if (branchMarketers.length === 0) {
      setSelectedMarketer("");
    }
  }, [selectedBranchCode, marketersData]);

  const filteredPipelines = pipelines.filter(p => {
    if (isPusat) {
      return p.branchCode === selectedBranchCode && (!selectedMarketer || p.marketerName === selectedMarketer);
    } else {
      return p.branchCode === currentUser.code && (!selectedMarketer || p.marketerName === selectedMarketer);
    }
  });

  const handleOpenAdd = () => {
    if (!selectedMarketer) {
      alert("Silakan pilih Nama Pemasar terlebih dahulu!");
      return;
    }
    setEditingId(null);
    setFormBranch(isPusat ? selectedBranchCode : currentUser.code);
    setFormCustomer("");
    setFormProduct("Tabungan");
    setFormNominal("");
    setFormMonth("Januari");
    setFormStatus("Pipeline");
    setFormNote("");
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingId(item.id);
    setFormBranch(item.branchCode);
    setFormCustomer(item.customerName);
    setFormProduct(item.product);
    setFormNominal(formatRupiah(item.nominal));
    setFormMonth(item.month);
    setFormStatus(item.status);
    setFormNote(item.note || "");
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data pipeline ini?")) {
      setPipelines(pipelines.filter(p => p.id !== id));
    }
  };

  const handleSavePipeline = (e) => {
    e.preventDefault();
    const rawNominal = parseRupiah(formNominal);
    if (!formCustomer.trim()) {
      alert("Nama Nasabah wajib diisi.");
      return;
    }
    if (rawNominal <= 0) {
      alert("Nominal dana harus lebih besar dari 0.");
      return;
    }

    if (editingId) {
      setPipelines(pipelines.map(p => {
        if (p.id === editingId) {
          return {
            ...p,
            branchCode: formBranch,
            marketerName: selectedMarketer,
            customerName: formCustomer.trim(),
            product: formProduct,
            nominal: rawNominal,
            month: formMonth,
            status: formStatus,
            note: formNote.trim().slice(0, 30)
          };
        }
        return p;
      }));
    } else {
      const newItem = {
        id: Date.now().toString(),
        branchCode: isPusat ? selectedBranchCode : currentUser.code,
        marketerName: selectedMarketer,
        customerName: formCustomer.trim(),
        product: formProduct,
        nominal: rawNominal,
        month: formMonth,
        status: formStatus,
        note: formNote.trim().slice(0, 30)
      };
      setPipelines([newItem, ...pipelines]);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#0066B3] font-extrabold">Manajemen Pipeline</span>
            <h2 className="text-xl font-bold text-slate-800">Input & Pembaruan Pipeline Produk Dana</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isPusat && (
              <div className="w-full md:w-64">
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Kantor Cabang</label>
                <select 
                  value={selectedBranchCode}
                  onChange={(e) => setSelectedBranchCode(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                >
                  {BRANCH_USERS.filter(b => b.code !== "0000").map(b => (
                    <option key={b.code} value={b.code}>{b.code} - {b.name}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="w-full md:w-64">
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Pilih Nama Pemasar (RO)</label>
              <select 
                value={selectedMarketer}
                onChange={(e) => setSelectedMarketer(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
              >
                {branchMarketers.map((m, idx) => (
                  <option key={idx} value={m.name}>{m.name} ({m.role})</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Daftar Pipeline: <span className="text-[#0066B3]">{selectedMarketer || "Semua Pemasar"}</span></h3>
            <p className="text-xs text-slate-500">Total data pipeline ditemukan: {filteredPipelines.length}</p>
          </div>

          <button 
            onClick={handleOpenAdd}
            className="bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4 text-[#FDB813]" />
            <span>+ Tambah Pipeline Baru</span>
          </button>
        </div>

        {filteredPipelines.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-blue-50 text-[#0066B3] rounded-full flex items-center justify-center mx-auto mb-3">
              <FileSpreadsheet className="w-8 h-8" />
            </div>
            <h4 className="text-sm font-bold text-slate-700">Belum ada data pipeline untuk pemasar ini</h4>
            <p className="text-xs text-slate-500 mt-1 mb-4">Klik tombol "+ Tambah Pipeline Baru" di atas atau di bawah tabel untuk mulai mencatat.</p>
            <button 
              onClick={handleOpenAdd}
              className="bg-[#0066B3] text-white text-xs font-semibold px-4 py-2 rounded-xl shadow"
            >
              Tambah Pipeline Sekarang
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 uppercase tracking-wider font-bold border-b border-slate-200">
                  <th className="p-3.5">Nasabah</th>
                  <th className="p-3.5">Cabang / KCP</th>
                  <th className="p-3.5">Produk</th>
                  <th className="p-3.5 text-right">Nominal (Rp)</th>
                  <th className="p-3.5 text-center">Bulan</th>
                  <th className="p-3.5 text-center">Status</th>
                  <th className="p-3.5">Keterangan</th>
                  <th className="p-3.5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPipelines.map((item) => {
                  const branchObj = BRANCH_USERS.find(b => b.code === item.branchCode);
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition">
                      <td className="p-3.5 font-bold text-slate-800">{item.customerName}</td>
                      <td className="p-3.5 text-slate-600 font-medium">{branchObj ? branchObj.name : item.branchCode}</td>
                      <td className="p-3.5">
                        <span className="bg-blue-50 text-[#0066B3] px-2 py-0.5 rounded font-semibold text-[11px]">
                          {item.product}
                        </span>
                      </td>
                      <td className="p-3.5 text-right font-extrabold text-slate-900 font-mono">
                        Rp {formatRupiah(item.nominal)}
                      </td>
                      <td className="p-3.5 text-center font-medium text-slate-700">{item.month}</td>
                      <td className="p-3.5 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${item.status === 'Closing' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-amber-100 text-amber-800 border border-amber-200'}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-slate-500 italic max-w-[150px] truncate" title={item.note}>
                        {item.note || "-"}
                      </td>
                      <td className="p-3.5 text-center">
                        <div className="flex items-center justify-center space-x-1.5">
                          <button 
                            onClick={() => handleOpenEdit(item)}
                            className="p-1.5 bg-blue-50 hover:bg-blue-100 text-[#0066B3] rounded-lg transition"
                            title="Edit"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button 
                            onClick={() => handleDelete(item.id)}
                            className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-center">
          <button 
            onClick={handleOpenAdd}
            className="w-full md:w-auto bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold px-6 py-3 rounded-xl shadow transition flex items-center justify-center space-x-2"
          >
            <Plus className="w-4 h-4 text-[#FDB813]" />
            <span>+ Tambah Pipeline Baru (Bawah Tabel)</span>
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in duration-150">
            <div className="bg-[#003366] p-4 text-white flex items-center justify-between border-b-4 border-[#FDB813]">
              <h3 className="font-bold text-sm">
                {editingId ? "Edit Data Pipeline" : "Tambah Pipeline Baru"} — {selectedMarketer}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-white hover:text-red-200 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePipeline} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nama Nasabah</label>
                <input 
                  type="text" 
                  placeholder="Contoh: PT Maju Sejahtera / Bpk. Budi"
                  value={formCustomer}
                  onChange={(e) => setFormCustomer(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Kantor Cabang / KCP</label>
                  <select 
                    value={formBranch}
                    onChange={(e) => setFormBranch(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                  >
                    {BRANCH_USERS.filter(b => b.code !== "0000").map(b => (
                      <option key={b.code} value={b.code}>{b.code} - {b.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Produk Dana</label>
                  <select 
                    value={formProduct}
                    onChange={(e) => setFormProduct(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                  >
                    {PRODUCTS.map(prod => (
                      <option key={prod} value={prod}>{prod}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nominal Dana (Rp)</label>
                  <input 
                    type="text" 
                    inputMode="numeric"
                    placeholder="Contoh: 500.000.000"
                    value={formNominal}
                    onChange={(e) => setFormNominal(formatRupiah(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Bulan Proyeksi</label>
                  <select 
                    value={formMonth}
                    onChange={(e) => setFormMonth(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                  >
                    {MONTHS.map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Status Pipeline</label>
                <select 
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                >
                  <option value="Pipeline">Pipeline (Proses Prospek)</option>
                  <option value="Closing">Closing (Berhasil Akuisisi)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Keterangan (Maks. 30 Karakter)</label>
                <input 
                  type="text" 
                  maxLength={30}
                  placeholder="Catatan singkat (opsional)"
                  value={formNote}
                  onChange={(e) => setFormNote(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                />
                <p className="text-[10px] text-slate-400 mt-1 text-right">{formNote.length}/30 karakter</p>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#003366] hover:bg-[#002244] text-white shadow transition flex items-center space-x-1"
                >
                  <CheckCircle className="w-4 h-4 text-[#FDB813]" />
                  <span>Submit / Simpan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 3. UPDATE DATA PEMASAR & KEKURANGAN TARGET TAB
// ==========================================
function MarketersAndTargetsTab({ currentUser, marketersData, setMarketersData, targetsData, setTargetsData }) {
  const isPusat = currentUser.code === "0000";
  const [selectedBranchCode, setSelectedBranchCode] = useState(isPusat ? "0075" : currentUser.code);

  const currentMarketers = marketersData[selectedBranchCode] || [];

  const [isMarketerModalOpen, setIsMarketerModalOpen] = useState(false);
  const [editingMarketerIndex, setEditingMarketerIndex] = useState(null);
  const [mName, setMName] = useState("");
  const [mRole, setMRole] = useState("Relationship Officer Konsumer");

  const [targetMonth, setTargetMonth] = useState("Januari");
  const targetKey = `${selectedBranchCode}-${targetMonth}`;
  const [targetValue, setTargetValue] = useState(
    targetsData[targetKey] !== undefined ? (targetsData[targetKey] < 0 ? `-${formatRupiah(Math.abs(targetsData[targetKey]))}` : formatRupiah(targetsData[targetKey])) : ""
  );

  useEffect(() => {
    const val = targetsData[targetKey];
    if (val !== undefined) {
      setTargetValue(val < 0 ? `-${formatRupiah(Math.abs(val))}` : formatRupiah(val));
    } else {
      setTargetValue("");
    }
  }, [selectedBranchCode, targetMonth, targetsData]);

  const handleOpenAddMarketer = () => {
    setEditingMarketerIndex(null);
    setMName("");
    setMRole("Relationship Officer Konsumer");
    setIsMarketerModalOpen(true);
  };

  const handleOpenEditMarketer = (index) => {
    const item = currentMarketers[index];
    setEditingMarketerIndex(index);
    setMName(item.name);
    setMRole(item.role);
    setIsMarketerModalOpen(true);
  };

  const handleDeleteMarketer = (index) => {
    if (window.confirm("Hapus pemasar ini dari daftar?")) {
      const updatedList = currentMarketers.filter((_, idx) => idx !== index);
      setMarketersData({
        ...marketersData,
        [selectedBranchCode]: updatedList
      });
    }
  };

  const handleSaveMarketer = (e) => {
    e.preventDefault();
    if (!mName.trim()) return;

    let updatedList = [...currentMarketers];
    if (editingMarketerIndex !== null) {
      updatedList[editingMarketerIndex] = { name: mName.trim(), role: mRole.trim() };
    } else {
      updatedList.push({ name: mName.trim(), role: mRole.trim() });
    }

    setMarketersData({
      ...marketersData,
      [selectedBranchCode]: updatedList
    });
    setIsMarketerModalOpen(false);
  };

  const handleSaveTarget = (e) => {
    e.preventDefault();
    const rawVal = parseRupiah(targetValue);
    setTargetsData({
      ...targetsData,
      [targetKey]: rawVal
    });
    alert(`Target/Kekurangan bulanan ${targetMonth} untuk ${BRANCH_USERS.find(b => b.code === selectedBranchCode)?.name} berhasil disimpan!`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-wider text-[#0066B3] font-extrabold">Manajemen Cabang</span>
          <h2 className="text-xl font-bold text-slate-800">Update Data Pemasar & Kekurangan Target Bulanan</h2>
        </div>

        {isPusat && (
          <div className="w-full md:w-72">
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Pilih Kantor Cabang</label>
            <select 
              value={selectedBranchCode}
              onChange={(e) => setSelectedBranchCode(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
            >
              {BRANCH_USERS.filter(b => b.code !== "0000").map(b => (
                <option key={b.code} value={b.code}>{b.code} - {b.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Daftar Pemasar Terdaftar</h3>
              <p className="text-xs text-slate-500">Cabang: {BRANCH_USERS.find(b => b.code === selectedBranchCode)?.name} (Total: {currentMarketers.length} Pemasar)</p>
            </div>

            <button 
              onClick={handleOpenAddMarketer}
              className="bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold px-3 py-2 rounded-xl shadow transition flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5 text-[#FDB813]" />
              <span>Tambah Pemasar</span>
            </button>
          </div>

          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 uppercase tracking-wider font-bold border-b border-slate-200">
                  <th className="p-3 w-12 text-center">No</th>
                  <th className="p-3">Nama Pemasar / RO</th>
                  <th className="p-3">Jabatan / Peran</th>
                  <th className="p-3 text-center w-24">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {currentMarketers.map((m, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition">
                    <td className="p-3 text-center font-bold text-slate-500">{idx + 1}</td>
                    <td className="p-3 font-extrabold text-slate-800">{m.name}</td>
                    <td className="p-3 text-slate-600 font-medium">{m.role}</td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <button 
                          onClick={() => handleOpenEditMarketer(idx)}
                          className="p-1 bg-blue-50 text-[#0066B3] rounded hover:bg-blue-100 transition"
                          title="Edit"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteMarketer(idx)}
                          className="p-1 bg-red-50 text-red-600 rounded hover:bg-red-100 transition"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#0066B3] font-extrabold">Evaluasi Target</span>
            <h3 className="font-bold text-slate-800 text-base mt-0.5">Kekurangan / Target Bulanan</h3>
            <p className="text-xs text-slate-500 mb-4">Masukkan minus (misal: -1000000000) untuk kekurangan target, atau positif jika sudah achieved.</p>

            <form onSubmit={handleSaveTarget} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Pilih Bulan</label>
                <select 
                  value={targetMonth}
                  onChange={(e) => setTargetMonth(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                >
                  {MONTHS.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Target / Kekurangan (Rp)</label>
                <input 
                  type="text"
                  inputMode="text"
                  value={targetValue}
                  onChange={(e) => {
                    const val = e.target.value;
                    setTargetValue(val);
                  }}
                  onBlur={(e) => {
                    const raw = parseRupiah(e.target.value);
                    setTargetValue(raw < 0 ? `-${formatRupiah(Math.abs(raw))}` : formatRupiah(raw));
                  }}
                  placeholder="Contoh: -1000000000 atau 500000000"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-black text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                  required
                />
                <p className="text-[10px] text-slate-400 mt-1">Gunakan tanda minus (-) untuk kekurangan (defisit), atau positif untuk surplus/target tercapai.</p>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold py-3 rounded-xl shadow transition flex items-center justify-center space-x-2"
              >
                <CheckCircle className="w-4 h-4 text-[#FDB813]" />
                <span>Simpan Target Bulanan</span>
              </button>
            </form>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 bg-blue-50/50 p-3 rounded-xl">
            <div className="flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-[#0066B3] shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-600">
                Nilai target/kekurangan (minus/positif) otomatis diperhitungkan dengan total realisasi *closing* pada dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>

      {isMarketerModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
            <div className="bg-[#003366] p-4 text-white flex items-center justify-between border-b-4 border-[#FDB813]">
              <h3 className="font-bold text-sm">
                {editingMarketerIndex !== null ? "Edit Data Pemasar" : "Tambah Pemasar Baru"}
              </h3>
              <button onClick={() => setIsMarketerModalOpen(false)} className="text-white hover:text-red-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMarketer} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nama Pemasar / RO</label>
                <input 
                  type="text" 
                  placeholder="Contoh: RAHMAT HIDAYAT"
                  value={mName}
                  onChange={(e) => setMName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Jabatan / Peran</label>
                <select 
                  value={mRole}
                  onChange={(e) => setMRole(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
                >
                  <option value="Relationship Officer Konsumer">Relationship Officer Konsumer</option>
                  <option value="Pemimpin Kantor Cabang Pembantu Tipe B">Pemimpin Kantor Cabang Pembantu Tipe B</option>
                  <option value="Pemimpin Kantor Cabang Pembantu Tipe A">Pemimpin Kantor Cabang Pembantu Tipe A</option>
                  <option value="Administrator">Administrator</option>
                </select>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => setIsMarketerModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#003366] text-white shadow"
                >
                  Simpan Pemasar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 4. DASHBOARD & ANALITIK TAB
// ==========================================
function DashboardTab({ currentUser, marketersData, pipelines, targetsData }) {
  const isPusat = currentUser.code === "0000";

  const [filterBranch, setFilterBranch] = useState("All");
  const [filterMarketer, setFilterMarketer] = useState("All");
  const [filterProduct, setFilterProduct] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterMonth, setFilterMonth] = useState("All");

  const filteredPipelines = pipelines.filter(p => {
    if (!isPusat && p.branchCode !== currentUser.code) return false;
    if (isPusat && filterBranch !== "All" && p.branchCode !== filterBranch) return false;
    if (filterMarketer !== "All" && p.marketerName !== filterMarketer) return false;
    if (filterProduct !== "All" && p.product !== filterProduct) return false;
    if (filterStatus !== "All" && p.status !== filterStatus) return false;
    if (filterMonth !== "All" && p.month !== filterMonth) return false;
    return true;
  });

  const totalPipelineAll = filteredPipelines.reduce((acc, curr) => acc + curr.nominal, 0);
  const totalPipelineClosing = filteredPipelines
    .filter(p => p.status === 'Closing')
    .reduce((acc, curr) => acc + curr.nominal, 0);
  const totalPipelineActive = filteredPipelines
    .filter(p => p.status === 'Pipeline')
    .reduce((acc, curr) => acc + curr.nominal, 0);

  // Menghitung Target / Kekurangan
  // Jika target bernilai negatif (kekurangan, misal -1M) atau positif (achieved),
  // gap akhir = Target Awal + Closing (atau jika target minus, gap tersisa = Target Negatif + Closing Closing)
  let totalTargetSum = 0;
  if (isPusat && filterBranch === "All") {
    Object.keys(targetsData).forEach(k => {
      if (filterMonth === "All" || k.endsWith(`-${filterMonth}`)) {
        totalTargetSum += (targetsData[k] || 0);
      }
    });
  } else {
    const bCode = isPusat ? filterBranch : currentUser.code;
    Object.keys(targetsData).forEach(k => {
      if (k.startsWith(`${bCode}-`) && (filterMonth === "All" || k.endsWith(`-${filterMonth}`))) {
        totalTargetSum += (targetsData[k] || 0);
      }
    });
  }

  const remainingPipeline = totalPipelineAll - totalPipelineClosing;
  // Gap atas kekurangan bulanan: Jika target minus (misal -1.000.000.000), maka saat closing bertambah (misal 300jt), defisit berkurang menjadi -700jt.
  const gapTarget = totalTargetSum + totalPipelineClosing;

  const handleDownloadReport = (type) => {
    let dataToExport = filteredPipelines;
    if (type === 'marketer' && filterMarketer !== 'All') {
      dataToExport = filteredPipelines.filter(p => p.marketerName === filterMarketer);
    } else if (type === 'product' && filterProduct !== 'All') {
      dataToExport = filteredPipelines.filter(p => p.product === filterProduct);
    }

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "ID,Kantor Cabang,Nama Pemasar,Nama Nasabah,Produk,Nominal,Bulan,Status,Keterangan\r\n";

    dataToExport.forEach(row => {
      const bObj = BRANCH_USERS.find(b => b.code === row.branchCode);
      const bName = bObj ? bObj.name : row.branchCode;
      csvContent += `"${row.id}","${bName}","${row.marketerName}","${row.customerName}","${row.product}",${row.nominal},"${row.month}","${row.status}","${row.note || ''}"\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Laporan_Pipeline_Dana_bjb_${type}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#0066B3] font-extrabold">Executive Dashboard</span>
            <h2 className="text-xl font-bold text-slate-800">Proyeksi Pipeline, Target & Akuisisi Produk Dana</h2>
          </div>

          <div className="flex items-center space-x-2">
            <button 
              onClick={() => handleDownloadReport('All')}
              className="bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition flex items-center space-x-1.5"
            >
              <Download className="w-4 h-4 text-[#FDB813]" />
              <span>Download Laporan CSV</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 pt-3 border-t border-slate-100">
          {isPusat && (
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Kantor Cabang</label>
              <select 
                value={filterBranch}
                onChange={(e) => setFilterBranch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
              >
                <option value="All">All (Semua Cabang)</option>
                {BRANCH_USERS.filter(b => b.code !== "0000").map(b => (
                  <option key={b.code} value={b.code}>{b.name}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Nama Pemasar</label>
            <select 
              value={filterMarketer}
              onChange={(e) => setFilterMarketer(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <option value="All">All (Semua Pemasar)</option>
              {Object.values(marketersData).flat().map((m, idx) => (
                <option key={idx} value={m.name}>{m.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Produk</label>
            <select 
              value={filterProduct}
              onChange={(e) => setFilterProduct(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <option value="All">All (Semua Produk)</option>
              {PRODUCTS.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Status</label>
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <option value="All">All (Semua Status)</option>
              <option value="Pipeline">Pipeline</option>
              <option value="Closing">Closing</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Bulan</label>
            <select 
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <option value="All">All (Semua Bulan)</option>
              {MONTHS.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-[#003366]">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Target / Kekurangan (Input)</span>
          <h3 className={`text-xl md:text-2xl font-black mt-1 font-mono ${totalTargetSum < 0 ? 'text-red-600' : 'text-slate-900'}`}>
            {totalTargetSum < 0 ? `-${formatRupiah(Math.abs(totalTargetSum))}` : formatRupiah(totalTargetSum)}
          </h3>
          <p className="text-xs text-slate-400 mt-1">Nilai target / minus kekurangan</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-[#0066B3]">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Total Pipeline All</span>
          <h3 className="text-xl md:text-2xl font-black text-[#0066B3] mt-1 font-mono">Rp {formatRupiah(totalPipelineAll)}</h3>
          <p className="text-xs text-slate-400 mt-1">Keseluruhan nilai prospek</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-emerald-500">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Pipeline Closing (Akuisisi)</span>
          <h3 className="text-xl md:text-2xl font-black text-emerald-700 mt-1 font-mono">Rp {formatRupiah(totalPipelineClosing)}</h3>
          <p className="text-xs text-emerald-600 font-semibold mt-1">Sudah direalisasikan</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-amber-500">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Gap / Sisa Defisit Target</span>
          <h3 className={`text-xl md:text-2xl font-black mt-1 font-mono ${gapTarget < 0 ? 'text-red-600' : 'text-emerald-700'}`}>
            {gapTarget < 0 ? `-${formatRupiah(Math.abs(gapTarget))}` : formatRupiah(gapTarget)}
          </h3>
          <p className="text-xs text-slate-600 font-semibold mt-1">
            {gapTarget < 0 ? "Masih ada kekurangan defisit" : "Target telah tercapai (Achieved)"}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 className="font-bold text-slate-800 text-sm">Rincian Data Pipeline (Filter Aktif)</h3>
          <span className="text-xs text-slate-500">Menampilkan {filteredPipelines.length} data</span>
        </div>

        {filteredPipelines.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-xs">
            Tidak ada data pipeline yang sesuai dengan filter yang dipilih.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 uppercase tracking-wider font-bold border-b border-slate-200">
                  <th className="p-3">Cabang</th>
                  <th className="p-3">Pemasar</th>
                  <th className="p-3">Nasabah</th>
                  <th className="p-3">Produk</th>
                  <th className="p-3 text-right">Nominal (Rp)</th>
                  <th className="p-3 text-center">Bulan</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPipelines.map((item) => {
                  const bObj = BRANCH_USERS.find(b => b.code === item.branchCode);
                  return (
                    <tr key={item.id} className="hover:bg-slate-50 transition">
                      <td className="p-3 font-medium text-slate-700">{bObj ? bObj.name : item.branchCode}</td>
                      <td className="p-3 font-bold text-slate-900">{item.marketerName}</td>
                      <td className="p-3 text-slate-800">{item.customerName}</td>
                      <td className="p-3">
                        <span className="bg-blue-50 text-[#0066B3] px-2 py-0.5 rounded font-semibold text-[11px]">
                          {item.product}
                        </span>
                      </td>
                      <td className="p-3 text-right font-extrabold text-slate-900 font-mono">
                        Rp {formatRupiah(item.nominal)}
                      </td>
                      <td className="p-3 text-center text-slate-700">{item.month}</td>
                      <td className="p-3 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${item.status === 'Closing' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-amber-100 text-amber-800 border border-amber-200'}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
