```react
import React, { useState, useEffect, useMemo, Component } from 'react';
import {
  Building2,
  Lock,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  Download,
  BarChart3,
  Users,
  FileSpreadsheet,
  Target,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertCircle,
  Filter,
  RotateCcw,
  Search,
  Wallet,
  ShieldCheck,
  Eye,
  EyeOff,
  Briefcase
} from 'lucide-react';

// ============================================================================
// SAFE STORAGE HELPER & ERROR BOUNDARY
// ============================================================================
const memoryStorage = {};
const safeStorage = {
  getItem: (key) => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return Object.prototype.hasOwnProperty.call(memoryStorage, key)
        ? memoryStorage[key]
        : null;
    }
  },
  setItem: (key, value) => {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      memoryStorage[key] = value;
    }
  },
  removeItem: (key) => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      delete memoryStorage[key];
    }
  }
};

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Terjadi kesalahan saat memuat tampilan aplikasi.'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-rose-200 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">Terjadi Gangguan Tampilan</h2>
            <p className="text-xs text-slate-600 break-words">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="w-full py-3 px-4 rounded-xl bg-[#003366] text-white font-bold text-sm cursor-pointer"
            >
              Muat Ulang Aplikasi
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// DATA MASTER 16 UNIT KERJA BANK BJB (KANWIL 1)
// ============================================================================
const BRANCHES = [
  { code: '0000', name: 'Kantor Pusat', excelName: 'KANTOR PUSAT', kcpList: ['Divisi Dana & Jasa Konsumer', 'Kantor Pusat Bandung'] },
  { code: '0075', name: 'KC BANDUNG BARAT', excelName: 'KC BANDUNG BARAT', kcpList: ['KC Bandung Barat', 'KCP Padalarang', 'KCP Lembang', 'KCP Batujajar', 'KCP Cililin', 'KCP Cikalongwetan'] },
  { code: '0080', name: 'KC BUAH BATU', excelName: 'KC BUAH BATU', kcpList: ['KC Buah Batu', 'KCP Turangga', 'KCP Margahayu Raya', 'KCP Kopo', 'KCP Dayeuhkolot'] },
  { code: '0014', name: 'KC CIANJUR', excelName: 'KC CIANJUR', kcpList: ['KC Cianjur', 'KCP Cipanas', 'KCP Ciranjang', 'KCP Sukanagara', 'KCP Sindangbarang'] },
  { code: '0023', name: 'KC CIMAHI', excelName: 'KC CIMAHI', kcpList: ['KC Cimahi', 'KCP Cimindi', 'KCP Leuwigajah', 'KCP Citeureup', 'KCP Melong'] },
  { code: '0052', name: 'KC KABUPATEN SUKABUMI', excelName: 'KC KABUPATEN SUKABUMI', kcpList: ['KC Kabupaten Sukabumi', 'KCP Palabuhan Ratu', 'KCP Cikembar', 'KCP Surade', 'KCP Jampang Kulon', 'KCP Sagaranten'] },
  { code: '0003', name: 'KC KARAWANG', excelName: 'KC KARAWANG', kcpList: ['KC Karawang', 'KCP Cikampek', 'KCP Rengasdengklok', 'KCP Telukjambe', 'KCP Klari'] },
  { code: '0078', name: 'KC MAJALAYA', excelName: 'KC MAJALAYA', kcpList: ['KC Majalaya', 'KCP Ciparay', 'KCP Rancaekek', 'KCP Cicalengka', 'KCP Paseh'] },
  { code: '0018', name: 'KC PURWAKARTA', excelName: 'KC PURWAKARTA', kcpList: ['KC Purwakarta', 'KCP Plered', 'KCP Campaka', 'KCP Wanayasa', 'KCP Jatiluhur'] },
  { code: '0022', name: 'KC SOREANG', excelName: 'KC SOREANG', kcpList: ['KC Soreang', 'KCP Ciwidey', 'KCP Banjaran', 'KCP Pangalengan', 'KCP Katapang'] },
  { code: '0008', name: 'KC SUBANG', excelName: 'KC SUBANG', kcpList: ['KC Subang', 'KCP Pamanukan', 'KCP Kalijati', 'KCP Pagaden', 'KCP Ciasem'] },
  { code: '0024', name: 'KC SUCI', excelName: 'KC SUCI', kcpList: ['KC Suci', 'KCP Cikutra', 'KCP PHH Mustofa', 'KCP Antapani', 'KCP Ujungberung'] },
  { code: '0006', name: 'KC SUKABUMI', excelName: 'KC SUKABUMI', kcpList: ['KC Sukabumi', 'KCP Cibadak', 'KCP Cicurug', 'KCP Cisaat', 'KCP Baros'] },
  { code: '0114', name: 'KC SUKAJADI', excelName: 'KC SUKAJADI', kcpList: ['KC Sukajadi', 'KCP Setiabudi', 'KCP Pasteur', 'KCP Sarijadi', 'KCP Cihampelas'] },
  { code: '0027', name: 'KC TAMANSARI', excelName: 'KC TAMANSARI', kcpList: ['KC Tamansari', 'KCP Dago', 'KCP Dipatiukur', 'KCP ITB', 'KCP Riau'] },
  { code: '0001', name: 'KC UTAMA BANDUNG', excelName: 'KC UTAMA BANDUNG', kcpList: ['KC Utama Bandung', 'KCP Braga', 'KCP Asia Afrika', 'KCP Balai Kota', 'KCP Gedung Sate'] }
];

const PRODUCTS = ['Tabungan', 'Gebyar', 'Boom', 'Deposito', 'Giro'];

const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const STATUS_OPTIONS = ['Pipeline', 'Closing'];

const ROLE_OPTIONS = [
  'Relationship Officer Konsumer',
  'Pemimpin Kantor Cabang Pembantu Tipe A',
  'Pemimpin Kantor Cabang Pembantu Tipe B',
  'Administrator'
];

// ============================================================================
// DATA REFERENSI PEMASAR BERSIH (251 PEMASAR - DATA PEMASAR KANWIL 1 FIX.XLSX)
// ============================================================================
const REFERENCE_MARKETERS_BY_BRANCH = {
  '0000': [
    { name: 'Admin Pusat', role: 'Administrator' }
  ],
  '0001': [
    { name: 'IRA SEPTIARA', role: 'Relationship Officer Konsumer' },
    { name: 'ANITA OCTAVIANI', role: 'Relationship Officer Konsumer' },
    { name: 'TANISSA DWI SEPTIVYANI', role: 'Relationship Officer Konsumer' },
    { name: 'KARTIKA HADIANI PUTRI', role: 'Relationship Officer Konsumer' },
    { name: 'WINDU NAWANG MAULAN', role: 'Relationship Officer Konsumer' },
    { name: 'DIAR PRAHANDY', role: 'Relationship Officer Konsumer' },
    { name: 'RIRIN KADRIANI', role: 'Relationship Officer Konsumer' },
    { name: 'RATIEH PURNAMASARI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'NUR HERISTIOWATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'ARIO PRASETIA KUSUMAH', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'TEDI YUSUP', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'SOPIAH SYAFITRI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'MINNATHY FAJRINA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'EVI FERDIANI EFFENDIE', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'TITA KARYANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'VENY EKA MAULIDHA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'RINA MARLYANA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'DWI RUNI UTAMI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'TRI SAKSILA RIZKI RISMAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'PRIMA ARIO GUNTORO', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ANASTASIA CINDRA BONAINGRATRI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'DAISIANY RUSDI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'EKA MEGAWATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0003': [
    { name: 'FIRMAN HARDI KUSNADI', role: 'Relationship Officer Konsumer' },
    { name: 'ROSSY ROSALINA', role: 'Relationship Officer Konsumer' },
    { name: 'MAYANG RESIA KA', role: 'Relationship Officer Konsumer' },
    { name: 'INDAH KAMILAH NURUL SYIFA', role: 'Relationship Officer Konsumer' },
    { name: 'RENNY ANGGRAENI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'FANJI MUHARYSHA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'WIWIN WIDIAWATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'VERONICA SEPTINAWATI T', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'ZAENAL ABIDIN', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'FEBRI PAKPAHAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'DIKI FITRIADI IRAWAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'VERLI RISKI SUTARI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'SUCI AMELIA INTANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'DEWI FAJAR K', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'HERU HERMAWAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'NITA MERLINA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'MENASKHI PERDANA PUTRA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'TATANG KURNIA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'NIKA JANUAR', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0006': [
    { name: 'ANA SULISTIYANTI SANUSI', role: 'Relationship Officer Konsumer' },
    { name: 'IMRAN ZALKARNAEN', role: 'Relationship Officer Konsumer' },
    { name: 'MIRA ROMEIDA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'INDRIANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'DINI FEBRIANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'RULLY KUSWANDY', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'HILDA EKAWATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'KRISTI SUSENDRA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0008': [
    { name: 'RISMA JAYANTI', role: 'Relationship Officer Konsumer' },
    { name: 'ILHAM NUR ZAWAHIRIL', role: 'Relationship Officer Konsumer' },
    { name: 'ANITA LESTARIE', role: 'Relationship Officer Konsumer' },
    { name: 'SITI DESYA LUTHFIANI', role: 'Relationship Officer Konsumer' },
    { name: 'MUMU SULAEMAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'BUDI SULISTYO', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'ROBBY YUNIARTO', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'TANTAN RAHMATULLAH', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'NOVIANI RAHAYU', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'RAKA GILANG UTAMA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'SANTI ARYATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'HARRY MULYANA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ASEP CAHYA GUMILAR', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'DINA KARTIKASARI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'TIO NASTASIA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'LIA CAROLINA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ANGGRI WIDIANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0014': [
    { name: 'PUSPA HYGEA AULIA', role: 'Relationship Officer Konsumer' },
    { name: 'IKBAL M. IBRAHIM', role: 'Relationship Officer Konsumer' },
    { name: 'SELLY APRILIYANTI HERDIYANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'DANI GUNANSYAH F', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'AYLA SOFIANA MARISCA R', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'DIMAS PRASETYA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'WENDA RACHMAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'IKA WAHYUNI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'DIAN AGUSTIAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ERRY ROBYANSYAH', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'RIKI PUSPITA MEDAL', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'MUHAMAD ILHAM NUR FALAH', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'HASANUDIN', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'BUDI AGUNG SANTOSA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'WANDONO CATUR', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'R. IGAR SURYAEKAPUTRA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0018': [
    { name: 'VINA VIRNANDA', role: 'Relationship Officer Konsumer' },
    { name: 'NANAN HASANAH', role: 'Relationship Officer Konsumer' },
    { name: 'NURWINA MEGA NINGRUM', role: 'Relationship Officer Konsumer' },
    { name: 'MAYA PURNAMASARI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'RESTY LARAS PRAWESTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'SENDI YUSTANTI ASRI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'MEGA AGUSTINA AFANDI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'RIZQY ISMAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'SUSI FEBRI SUSANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'R. ANKA RUCITA SUMAGA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'NOVAN PAHLAVI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0022': [
    { name: 'SANTI PUSPA DEWI', role: 'Relationship Officer Konsumer' },
    { name: 'FARAH GALARINA KHADIJA', role: 'Relationship Officer Konsumer' },
    { name: 'GIOVANI ANGGASTA', role: 'Relationship Officer Konsumer' },
    { name: 'RA DWI UTAMI WIDYAWATI', role: 'Relationship Officer Konsumer' },
    { name: 'ADE IRVAN HERDIANA', role: 'Relationship Officer Konsumer' },
    { name: 'ANGGI PRIMADITA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'SITA ISRINA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'KARINA HENDRAYANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'IMANIAR PRIHANDINI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'DEWI ARIANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'ERLIN SUSANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'ELIS DARMAWATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'RACHMAT ROSADI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'IMAS MASLIAH SRI MULYANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'SUSAN FITRIANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'NESIA WIDIANINGSIH', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'RIDWAN TAUFIK RENALDI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'RISKI AMANDA PUTRI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ERWIN GUNAWAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'AULIA ZAKIAH FIRDAUS', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0023': [
    { name: 'HIRAQI AL MUCHTEN', role: 'Relationship Officer Konsumer' },
    { name: 'FEBRINA AYUNA SAFITRI', role: 'Relationship Officer Konsumer' },
    { name: 'ALVINA PUJI ASTUTI', role: 'Relationship Officer Konsumer' },
    { name: 'NITA ANDRIANA KUSWA', role: 'Relationship Officer Konsumer' },
    { name: 'ANGGI DAMAYANTI', role: 'Relationship Officer Konsumer' },
    { name: 'DARIS ANGGI', role: 'Relationship Officer Konsumer' },
    { name: 'RIA FITRIANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'SONNY MULYADI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'AHMAD NUGRAHA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ELIA HAYATININGSIH', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'VIDY HAMBARWATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'WULAN SITI ROHMAH', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'HENDRA NURDIANSYAH', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ANDREAS ANDRI SATMONO', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0024': [
    { name: 'LEVANA PUTRI ADINDA', role: 'Relationship Officer Konsumer' },
    { name: 'ANISSA AGUSTINA NUR', role: 'Relationship Officer Konsumer' },
    { name: 'RADEN TRESSA AMELIA', role: 'Relationship Officer Konsumer' },
    { name: 'NADYA ANDES ELSANDR', role: 'Relationship Officer Konsumer' },
    { name: 'NIKE RACHMAWATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'JAJANG NURJAMAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'DINY JULIAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'FEBBY LEOLITA GUSTINI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'ANGGA DWI PERMADI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'KEN UMA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'YANNE KARTIKA P', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'WASITO UTOMO', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'DILLA FAJRIANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ERNA ROSYA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'SONY SANTOSO', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0027': [
    { name: 'IVI SHAVINA RACHMAN', role: 'Relationship Officer Konsumer' },
    { name: 'MUHAMMAD RIZKI FAUZ', role: 'Relationship Officer Konsumer' },
    { name: 'HARISYA AUFA', role: 'Relationship Officer Konsumer' },
    { name: 'THENNY YANNEARY', role: 'Relationship Officer Konsumer' },
    { name: 'RESSA RACHELLIA PERMATA', role: 'Relationship Officer Konsumer' },
    { name: 'RIZKYTA PUTERI NAYOLA', role: 'Relationship Officer Konsumer' },
    { name: 'NIRA ERNAWATI', role: 'Relationship Officer Konsumer' },
    { name: 'IRA MARIAH SUCIATY', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'YULIA DAMAYANTI MA RUF', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'HABSAH QODARIYAH', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'DINDA AYU MAHARANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'RIKA ANDRIANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'MEGA FEFRIANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'AIRINA DESTIANI AZIZAH', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'BILLY', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'FITRIA HATULIMA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'LIZA ANGRAINI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'SETIA MANAH RESMINI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'TIA INDRIATI EKA GUSTINI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'POVIE AVIANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'NOVFAIZAL SURYAMIHARJA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'YULLI FITRIANTY', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'NURUL RAHMANINGRUM', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'MUCHAMAD DARINDRA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0052': [
    { name: 'AGNES GANEVIA', role: 'Relationship Officer Konsumer' },
    { name: 'RARAS TRESNA FEBRIA', role: 'Relationship Officer Konsumer' },
    { name: 'ELIZABETH MARLENDA', role: 'Relationship Officer Konsumer' },
    { name: 'NAUFAL ZAENUL ARIPIN', role: 'Relationship Officer Konsumer' },
    { name: 'SUNARYA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'MUGI WINA FADILLA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'WILDAN JULIANSYAH', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'RIKA MUSTIKAWATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'WILLY SUTEJA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'SAKINAH', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'ALI ROHMAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'YENI AMELIA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'MELLA NOORLAELA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'RESA YULIAN ANDRIANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'EDI JUNAEDI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'RISRIS NOVIASARI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'NIDA ROCHMAYANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'YOSSI PRASETIYO', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ANDIKA SUPERMAS', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'YOGA OLGIVANA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ITA DUWINIATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0075': [
    { name: 'MEILANA RAHMAWATI', role: 'Relationship Officer Konsumer' },
    { name: 'ARRIE WAHYU N', role: 'Relationship Officer Konsumer' },
    { name: 'CHARISSA MAHARANI A', role: 'Relationship Officer Konsumer' },
    { name: 'ANISA FITRIANINGSIH', role: 'Relationship Officer Konsumer' },
    { name: 'INTAN NURYULIANA AN', role: 'Relationship Officer Konsumer' },
    { name: 'AYU SITI NURAENI', role: 'Relationship Officer Konsumer' },
    { name: 'RESA DEA FEBRIANE', role: 'Relationship Officer Konsumer' },
    { name: 'ANITA', role: 'Relationship Officer Konsumer' },
    { name: 'MUHAMMAD HAFID F', role: 'Relationship Officer Konsumer' },
    { name: 'ASEP SOMANTRI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'GEOVANI HENING PITRAULI S', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'YONA RENANTI DESTRIA P', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'RIKE REPUBLIK', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'ALDI PRAYUDA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'HERDIANA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'EFA SURYA NUR ALAM', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'MAYA INDRASARI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'CITRA SALEHA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'DIKI IRAWAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'MOHAMMAD RISSAMSI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'MUHAMMAD DANI NUGRAHA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'CECEP DODI WIJAYA', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'TEGUH YOGASUARA R', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'GRANTIKA GALIH P', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'YANI NURHAYANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0078': [
    { name: 'ISMI LANDASWATI', role: 'Relationship Officer Konsumer' },
    { name: 'RUSWANTO', role: 'Relationship Officer Konsumer' },
    { name: 'LIES ANGGI PUSPITA', role: 'Relationship Officer Konsumer' },
    { name: 'RENI ROHITASARI', role: 'Relationship Officer Konsumer' },
    { name: 'RIZQI GUMILANG', role: 'Relationship Officer Konsumer' },
    { name: 'YURISKE SOFYANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'HANI HARYATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'FOENI OCTAVIANI R', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'POPPY CHOERUNNISA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'SISKA AFIANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'SATRIA HERDIYA', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'PIPIT OKTAVIA HASTUTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'HERMAWAN SETIAWAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'YULIA SAVITRI WIDIAWATI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'BATARI PERMATA MALAYENI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0080': [
    { name: 'RATU GUSTINI NURJAN', role: 'Relationship Officer Konsumer' },
    { name: 'MUTIAH', role: 'Relationship Officer Konsumer' },
    { name: 'AMELIA NADIA DAMAYANTI', role: 'Relationship Officer Konsumer' },
    { name: 'ACHMAD MAULANA YUSUF', role: 'Relationship Officer Konsumer' },
    { name: 'MOCH RENDI TRIANA', role: 'Relationship Officer Konsumer' },
    { name: 'NATASHA ASMARANDINA', role: 'Relationship Officer Konsumer' },
    { name: 'WAHYUNI SRI RAHAYU', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'HENI MULYANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'JULIYANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'LISTIANA SULASTRI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ARIE AGUSTIAN', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'AYU WULANDARI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ],
  '0114': [
    { name: 'RINJANI FAJAR PUTRI', role: 'Relationship Officer Konsumer' },
    { name: 'GITA TRESNA SAKTI', role: 'Relationship Officer Konsumer' },
    { name: 'SRI ASTUTI DAMAYANT', role: 'Relationship Officer Konsumer' },
    { name: 'ADHY MAULANA SOFYAN', role: 'Relationship Officer Konsumer' },
    { name: 'RIFA ABDUL ROHMAN', role: 'Relationship Officer Konsumer' },
    { name: 'WIDYA NOVIANSIH', role: 'Relationship Officer Konsumer' },
    { name: 'EVI ARIYANI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'ADRIAN NUUR RAKHMAT', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'RESTI JULIANTI', role: 'Pemimpin Kantor Cabang Pembantu Tipe B' },
    { name: 'AULIA HASAN SUMANTRI', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' },
    { name: 'ARIYADI MUHAMAD', role: 'Pemimpin Kantor Cabang Pembantu Tipe A' }
  ]
};

// Flatten data JSON referensi Excel menjadi daftar terstruktur per cabang
const INITIAL_MARKETERS = Object.entries(REFERENCE_MARKETERS_BY_BRANCH).flatMap(
  ([branchCode, list]) => {
    const branchObj = BRANCHES.find((b) => b.code === branchCode);
    const defaultUnit = branchObj?.kcpList?.[0] || branchObj?.name || branchCode;
    return list.map((item, idx) => ({
      id: `mkt-${branchCode}-${idx + 1}`,
      branchCode,
      name: item.name,
      role: item.role,
      unit: defaultUnit
    }));
  }
);

// ============================================================================
// HELPER FORMAT RUPIAH & ANGKA
// ============================================================================
const formatRupiah = (num) => {
  const n = Number(num) || 0;
  return new Intl.NumberFormat('id-ID').format(Math.round(n));
};

const formatRupiahFull = (num) => {
  const n = Number(num) || 0;
  const prefix = n < 0 ? '-Rp ' : 'Rp ';
  return prefix + new Intl.NumberFormat('id-ID').format(Math.abs(Math.round(n)));
};

const formatCompactRupiah = (num) => {
  const abs = Math.abs(Number(num) || 0);
  const sign = num < 0 ? '-' : '';
  if (abs >= 1_000_000_000_000) return `${sign}Rp ${(abs / 1_000_000_000_000).toFixed(2)} T`;
  if (abs >= 1_000_000_000) return `${sign}Rp ${(abs / 1_000_000_000).toFixed(2)} M`;
  if (abs >= 1_000_000) return `${sign}Rp ${(abs / 1_000_000).toFixed(1)} Jt`;
  return formatRupiahFull(num);
};

const parseFormattedNumber = (str) => {
  if (typeof str === 'number') return str;
  const cleaned = String(str).replace(/[^\d]/g, '');
  return cleaned ? parseInt(cleaned, 10) : 0;
};

// ============================================================================
// DATA SAMPLE PIPELINE & TARGET (MENGGUNAKAN NAMA PEMASAR BARU DARI REFERENSI)
// ============================================================================
const CURRENT_MONTH_NAME = MONTHS[new Date().getMonth()];

const getRefMarketerId = (branchCode, exactOrPartialName) => {
  const found = INITIAL_MARKETERS.find(
    (m) => m.branchCode === branchCode && m.name.includes(exactOrPartialName)
  );
  return (
    found?.id ||
    INITIAL_MARKETERS.find((m) => m.branchCode === branchCode)?.id ||
    'mkt-0075-1'
  );
};

const INITIAL_PIPELINES = [
  // 0075 - KC BANDUNG BARAT
  {
    id: 'pip-7501',
    branchCode: '0075',
    marketerId: getRefMarketerId('0075', 'MEILANA RAHMAWATI'),
    customerName: 'PT Wisata Alam Lembang',
    officeUnit: 'KCP Lembang',
    amount: 1250000000,
    product: 'Giro',
    month: CURRENT_MONTH_NAME,
    status: 'Closing',
    notes: 'Settlement tiket wisata'
  },
  {
    id: 'pip-7502',
    branchCode: '0075',
    marketerId: getRefMarketerId('0075', 'DIKI IRAWAN'),
    customerName: 'PT Industri Baja Padalarang',
    officeUnit: 'KCP Padalarang',
    amount: 950000000,
    product: 'Deposito',
    month: CURRENT_MONTH_NAME,
    status: 'Pipeline',
    notes: 'Penempatan dana cadangan'
  },
  {
    id: 'pip-7503',
    branchCode: '0075',
    marketerId: getRefMarketerId('0075', 'ARRIE WAHYU N'),
    customerName: 'RSUD Bandung Barat',
    officeUnit: 'KC Bandung Barat',
    amount: 1650000000,
    product: 'Giro',
    month: CURRENT_MONTH_NAME,
    status: 'Closing',
    notes: 'Rekening operasional BLUD'
  },

  // 0080 - KC BUAH BATU
  {
    id: 'pip-8001',
    branchCode: '0080',
    marketerId: getRefMarketerId('0080', 'RATU GUSTINI NURJAN'),
    customerName: 'PT Maju Bersama Sejahtera',
    officeUnit: 'KC Buah Batu',
    amount: 1300000000,
    product: 'Giro',
    month: CURRENT_MONTH_NAME,
    status: 'Closing',
    notes: 'Dana operasional proyek'
  },
  {
    id: 'pip-8002',
    branchCode: '0080',
    marketerId: getRefMarketerId('0080', 'AMELIA NADIA DAMAYANTI'),
    customerName: 'dr. Ratna Sari Dewi',
    officeUnit: 'KCP Turangga',
    amount: 450000000,
    product: 'Gebyar',
    month: CURRENT_MONTH_NAME,
    status: 'Closing',
    notes: 'Program Tandamata Gebyar'
  },
  {
    id: 'pip-8003',
    branchCode: '0080',
    marketerId: getRefMarketerId('0080', 'HENI MULYANI'),
    customerName: 'Yayasan Pendidikan Harapan',
    officeUnit: 'KCP Margahayu Raya',
    amount: 750000000,
    product: 'Tabungan',
    month: CURRENT_MONTH_NAME,
    status: 'Pipeline',
    notes: 'Dana SPP semester baru'
  },

  // 0001 - KC UTAMA BANDUNG
  {
    id: 'pip-0101',
    branchCode: '0001',
    marketerId: getRefMarketerId('0001', 'IRA SEPTIARA'),
    customerName: 'PT Nusantara Energi Persada',
    officeUnit: 'KC Utama Bandung',
    amount: 3400000000,
    product: 'Giro',
    month: CURRENT_MONTH_NAME,
    status: 'Closing',
    notes: 'Rekening escrow mitra'
  },
  {
    id: 'pip-0102',
    branchCode: '0001',
    marketerId: getRefMarketerId('0001', 'EVI FERDIANI EFFENDIE'),
    customerName: 'Koperasi Karyawan Sehat',
    officeUnit: 'KCP Braga',
    amount: 1750000000,
    product: 'Deposito',
    month: CURRENT_MONTH_NAME,
    status: 'Pipeline',
    notes: 'Jatuh tempo pekan depan'
  },

  // 0023 - KC CIMAHI
  {
    id: 'pip-2301',
    branchCode: '0023',
    marketerId: getRefMarketerId('0023', 'HIRAQI AL MUCHTEN'),
    customerName: 'PT Tekstil Jaya Abadi',
    officeUnit: 'KC Cimahi',
    amount: 1400000000,
    product: 'Giro',
    month: CURRENT_MONTH_NAME,
    status: 'Closing',
    notes: 'Dana pembayaran vendor'
  },
  {
    id: 'pip-2302',
    branchCode: '0023',
    marketerId: getRefMarketerId('0023', 'AHMAD NUGRAHA'),
    customerName: 'Hj. Yayah Rokayah',
    officeUnit: 'KCP Cimindi',
    amount: 420000000,
    product: 'Boom',
    month: CURRENT_MONTH_NAME,
    status: 'Pipeline',
    notes: 'Konfirmasi pencairan'
  },

  // 0114 - KC SUKAJADI
  {
    id: 'pip-1401',
    branchCode: '0114',
    marketerId: getRefMarketerId('0114', 'RINJANI FAJAR PUTRI'),
    customerName: 'Klinik Utama Sehat Sentosa',
    officeUnit: 'KC Sukajadi',
    amount: 900000000,
    product: 'Deposito',
    month: CURRENT_MONTH_NAME,
    status: 'Closing',
    notes: 'Dana cadangan ekspansi'
  },

  // 0003 - KC KARAWANG & 0024 - KC SUCI
  {
    id: 'pip-0301',
    branchCode: '0003',
    marketerId: getRefMarketerId('0003', 'FIRMAN HARDI KUSNADI'),
    customerName: 'PT Kawasan Industri Karawang',
    officeUnit: 'KC Karawang',
    amount: 2150000000,
    product: 'Giro',
    month: CURRENT_MONTH_NAME,
    status: 'Closing',
    notes: 'Transaksi rutin bulanan'
  },
  {
    id: 'pip-2401',
    branchCode: '0024',
    marketerId: getRefMarketerId('0024', 'LEVANA PUTRI ADINDA'),
    customerName: 'CV Bintang Timur Bandung',
    officeUnit: 'KC Suci',
    amount: 680000000,
    product: 'Tabungan',
    month: CURRENT_MONTH_NAME,
    status: 'Pipeline',
    notes: 'Proses pembukaan rekening'
  }
];

const INITIAL_TARGETS = [
  { branchCode: '0075', month: CURRENT_MONTH_NAME, targetShortfall: 3200000000 },
  { branchCode: '0080', month: CURRENT_MONTH_NAME, targetShortfall: 3000000000 },
  { branchCode: '0001', month: CURRENT_MONTH_NAME, targetShortfall: 5500000000 },
  { branchCode: '0023', month: CURRENT_MONTH_NAME, targetShortfall: 2000000000 },
  { branchCode: '0114', month: CURRENT_MONTH_NAME, targetShortfall: 1800000000 },
  { branchCode: '0003', month: CURRENT_MONTH_NAME, targetShortfall: 3200000000 },
  { branchCode: '0024', month: CURRENT_MONTH_NAME, targetShortfall: 1500000000 },
  { branchCode: '0027', month: CURRENT_MONTH_NAME, targetShortfall: 1400000000 },
  { branchCode: '0014', month: CURRENT_MONTH_NAME, targetShortfall: 1200000000 },
  { branchCode: '0006', month: CURRENT_MONTH_NAME, targetShortfall: 1300000000 },
  { branchCode: '0008', month: CURRENT_MONTH_NAME, targetShortfall: 1100000000 },
  { branchCode: '0018', month: CURRENT_MONTH_NAME, targetShortfall: 1250000000 },
  { branchCode: '0022', month: CURRENT_MONTH_NAME, targetShortfall: 1150000000 },
  { branchCode: '0052', month: CURRENT_MONTH_NAME, targetShortfall: 950000000 },
  { branchCode: '0078', month: CURRENT_MONTH_NAME, targetShortfall: 1050000000 }
];

// ============================================================================
// KOMPONEN LOGO KORPORAT BANK BJB (CUSTOM SVG)
// ============================================================================
function BjbLogo({ size = 'md' }) {
  const heights = { sm: 'h-8', md: 'h-10', lg: 'h-12' };
  return (
    <div className="flex items-center gap-2.5 sm:gap-3 select-none">
      <div className="relative flex items-center justify-center bg-white rounded-xl p-1.5 shadow-sm border border-blue-100 shrink-0">
        <svg className={heights[size]} viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M84 8C96 8 108 14 112 24C104 18 93 15 80 16L84 8Z" fill="#0066B3" />
          <path d="M78 18C92 17 104 22 110 31C101 26 90 24 75 26L78 18Z" fill="#FDB813" />
          <path d="M72 28C87 27 99 31 106 39C96 35 85 34 69 36L72 28Z" fill="#003366" />
          <text
            x="6"
            y="36"
            fill="#003366"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="32"
            letterSpacing="-1.5"
          >
            bjb
          </text>
        </svg>
      </div>
      <div className="leading-tight">
        <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#FDB813]">
          bank bjb • Kanwil 1
        </div>
        <div className="text-sm sm:text-base font-extrabold text-white tracking-tight">
          Dana Pipeline Monitor
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// KOMPONEN NAVIGATION TAB BUTTON (DESKTOP)
// ============================================================================
function NavTabButton({ active, onClick, icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
        active
          ? 'bg-[#FDB813] text-[#003366] shadow-sm'
          : 'text-blue-100 hover:bg-white/10 hover:text-white'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

// ============================================================================
// HALAMAN LOGIN PER KANTOR CABANG
// ============================================================================
function LoginPage({ onLogin }) {
  const [selectedCode, setSelectedCode] = useState('0075');
  const [password, setPassword] = useState('0075');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleBranchSelect = (code) => {
    setSelectedCode(code);
    setPassword('');
    setErrorMsg('');
  };

  const handleAutoFillPassword = () => {
    setPassword(selectedCode);
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const branchObj = BRANCHES.find((b) => b.code === selectedCode);
    if (!branchObj) {
      setErrorMsg('Silakan pilih Kantor Cabang terlebih dahulu.');
      return;
    }
    if (password.trim() !== branchObj.code) {
      setErrorMsg(
        `Password salah! Gunakan nomor kode cabang 4 digit untuk ${branchObj.name} (${branchObj.code}).`
      );
      return;
    }
    onLogin(branchObj);
  };

  const selectedBranchObj = BRANCHES.find((b) => b.code === selectedCode);
  const branchMarketerCount = (REFERENCE_MARKETERS_BY_BRANCH[selectedCode] || []).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002244] via-[#003366] to-[#0066B3] flex flex-col justify-center items-center p-4 sm:p-6">
      <div className="w-full max-w-md space-y-5">
        <div className="flex flex-col items-center text-center space-y-2">
          <BjbLogo size="lg" />
          <p className="text-xs sm:text-sm text-blue-100 max-w-sm">
            Sistem Monitoring & Proyeksi Akuisisi Pipeline Produk Dana (DPK) Kantor Cabang
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-[#003366]">
                Login Unit Kerja
              </h1>
              <p className="text-xs text-slate-500">Pilih Kantor Cabang & masukkan Kode Cabang</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#003366] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* User Dropdown: 16 Kantor Cabang */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                User (Kantor Cabang)
              </label>
              <div className="relative">
                <Building2 className="w-5 h-5 text-[#0066B3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedCode}
                  onChange={(e) => handleBranchSelect(e.target.value)}
                  className="w-full min-h-[48px] pl-11 pr-4 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#0066B3] rounded-xl text-sm font-bold text-[#003366] focus:outline-none"
                >
                  {BRANCHES.map((b) => (
                    <option key={b.code} value={b.code}>
                      {b.code} - {b.name}
                    </option>
                  ))}
                </select>
              </div>
              {selectedBranchObj && (
                <p className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                  <span>
                    Unit: <strong className="text-slate-700">{selectedBranchObj.excelName}</strong>
                  </span>
                  <span className="font-semibold text-[#0066B3]">
                    {branchMarketerCount} Pemasar Terdaftar
                  </span>
                </p>
              )}
            </div>

            {/* Password: Kode Cabang */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Password (Nomor Kode Cabang)
                </label>
                <button
                  type="button"
                  onClick={handleAutoFillPassword}
                  className="text-[11px] font-bold text-[#0066B3] hover:underline cursor-pointer"
                >
                  Isi Otomatis Kode ({selectedCode})
                </button>
              </div>
              <div className="relative">
                <Lock className="w-5 h-5 text-[#0066B3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="Masukkan 4 digit kode cabang..."
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMsg('');
                  }}
                  className="w-full min-h-[48px] pl-11 pr-12 py-3 bg-slate-50 border-2 border-slate-200 focus:border-[#0066B3] rounded-xl text-base font-mono font-extrabold tracking-widest text-slate-900 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[50px] py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#003366] to-[#0066B3] hover:from-[#002244] hover:to-[#005091] text-white font-extrabold text-sm shadow-lg transition cursor-pointer"
            >
              Masuk ke Aplikasi ({selectedBranchObj?.name})
            </button>

            {/* Quick Login Shortcuts */}
            <div className="pt-3 border-t border-slate-100">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 text-center">
                Akses Cepat (1-Klik Login)
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onLogin(BRANCHES.find((b) => b.code === '0075'))}
                  className="min-h-[40px] px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#003366] text-xs font-bold border border-blue-200 transition cursor-pointer"
                >
                  0075 - KC BANDUNG BARAT
                </button>
                <button
                  type="button"
                  onClick={() => onLogin(BRANCHES.find((b) => b.code === '0000'))}
                  className="min-h-[40px] px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold border border-[#FDB813] transition cursor-pointer"
                >
                  0000 - Kantor Pusat
                </button>
              </div>
            </div>
          </form>
        </div>

        <p className="text-center text-[11px] text-blue-200/85">
          bank bjb • Tandamata Untuk Negeri
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// KOMPONEN UTAMA APLIKASI
// ============================================================================
function MainApp() {
  // Bersihkan key versi lama jika masih ada di browser
  useEffect(() => {
    ['bjb_pipeline_marketers_v1', 'bjb_pipeline_marketers_v2', 'bjb_pipeline_marketers_v3'].forEach(
      (oldKey) => safeStorage.removeItem(oldKey)
    );
  }, []);

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = safeStorage.getItem('bjb_pipeline_user_v4');
    if (!saved) return null;
    try {
      return JSON.parse(saved);
    } catch {
      return null;
    }
  });

  const [marketers, setMarketers] = useState(() => {
    const saved = safeStorage.getItem('bjb_pipeline_marketers_v4');
    if (!saved) return INITIAL_MARKETERS;
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_MARKETERS;
    } catch {
      return INITIAL_MARKETERS;
    }
  });

  const [pipelines, setPipelines] = useState(() => {
    const saved = safeStorage.getItem('bjb_pipeline_items_v4');
    if (!saved) return INITIAL_PIPELINES;
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : INITIAL_PIPELINES;
    } catch {
      return INITIAL_PIPELINES;
    }
  });

  const [targets, setTargets] = useState(() => {
    const saved = safeStorage.getItem('bjb_pipeline_targets_v4');
    if (!saved) return INITIAL_TARGETS;
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : INITIAL_TARGETS;
    } catch {
      return INITIAL_TARGETS;
    }
  });

  const [activeMenu, setActiveMenu] = useState(() =>
    currentUser?.code === '0000' ? 'dashboard' : 'input'
  );
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);

  useEffect(() => {
    safeStorage.setItem('bjb_pipeline_marketers_v4', JSON.stringify(marketers));
  }, [marketers]);

  useEffect(() => {
    safeStorage.setItem('bjb_pipeline_items_v4', JSON.stringify(pipelines));
  }, [pipelines]);

  useEffect(() => {
    safeStorage.setItem('bjb_pipeline_targets_v4', JSON.stringify(targets));
  }, [targets]);

  useEffect(() => {
    if (currentUser) {
      safeStorage.setItem('bjb_pipeline_user_v4', JSON.stringify(currentUser));
    } else {
      safeStorage.removeItem('bjb_pipeline_user_v4');
    }
  }, [currentUser]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  };

  const handleLogin = (branchObj) => {
    setCurrentUser(branchObj);
    setActiveMenu(branchObj.code === '0000' ? 'dashboard' : 'input');
    showToast(`Selamat datang, ${branchObj.code} - ${branchObj.name}`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    showToast('Anda telah keluar dari sistem.', 'info');
  };

  const handleResetToExcelReference = () => {
    setConfirmModal({
      title: 'Reset ke Data Referensi Excel?',
      message:
        'Seluruh data pemasar akan dikembalikan bersih ke 251 pemasar sesuai file Excel "Data Pemasar Kanwil 1 Fix.xlsx", beserta data pipeline & target awal.',
      confirmText: 'Ya, Reset ke Referensi Excel',
      danger: true,
      onConfirm: () => {
        safeStorage.removeItem('bjb_pipeline_marketers_v4');
        safeStorage.removeItem('bjb_pipeline_items_v4');
        safeStorage.removeItem('bjb_pipeline_targets_v4');
        setMarketers(INITIAL_MARKETERS);
        setPipelines(INITIAL_PIPELINES);
        setTargets(INITIAL_TARGETS);
        setConfirmModal(null);
        showToast('Berhasil di-reset ke 251 Data Referensi Excel Kanwil 1 Fix!', 'success');
      }
    });
  };

  if (!currentUser) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        {toast && <ToastBanner toast={toast} onClose={() => setToast(null)} />}
      </>
    );
  }

  const isHeadOffice = currentUser.code === '0000';

  const navItems = isHeadOffice
    ? [
        {
          id: 'dashboard',
          shortLabel: 'Dashboard',
          label: 'Dashboard Monitoring',
          icon: <BarChart3 className="w-5 h-5 md:w-4 md:h-4" />
        },
        {
          id: 'master',
          shortLabel: 'Pemasar & Target',
          label: 'Data Pemasar & Target',
          icon: <Users className="w-5 h-5 md:w-4 md:h-4" />
        }
      ]
    : [
        {
          id: 'input',
          shortLabel: 'Input Pipeline',
          label: 'Input & Update Pipeline',
          icon: <FileSpreadsheet className="w-5 h-5 md:w-4 md:h-4" />
        },
        {
          id: 'master',
          shortLabel: 'Pemasar & Target',
          label: 'Data Pemasar & Target',
          icon: <Users className="w-5 h-5 md:w-4 md:h-4" />
        },
        {
          id: 'dashboard',
          shortLabel: 'Dashboard',
          label: 'Dashboard Monitoring',
          icon: <BarChart3 className="w-5 h-5 md:w-4 md:h-4" />
        }
      ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans pb-24 md:pb-0">
      {/* HEADER NAVBAR KORPORAT BANK BJB */}
      <header className="bg-gradient-to-r from-[#002244] via-[#003366] to-[#0066B3] text-white shadow-lg sticky top-0 z-30 border-b-4 border-[#FDB813]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2.5 sm:py-3 gap-2">
            <BjbLogo size="sm" />

            <div className="flex items-center gap-1.5 sm:gap-3">
              <div className="hidden md:flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 rounded-xl">
                <div
                  className={`w-2.5 h-2.5 rounded-full ${
                    isHeadOffice ? 'bg-[#FDB813] animate-pulse' : 'bg-emerald-400'
                  }`}
                />
                <div className="text-xs">
                  <span className="text-blue-200 block leading-none">Unit Kerja Login</span>
                  <span className="font-bold text-white tracking-wide">
                    {currentUser.code} - {currentUser.name}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetToExcelReference}
                title="Reset ke Data Referensi Excel"
                className="min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-blue-100 hover:text-white transition border border-white/15 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="hidden sm:inline">Reset ke Data Referensi Excel</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="min-h-[40px] px-3 sm:px-3.5 py-2 rounded-xl bg-[#FDB813] hover:bg-amber-400 text-[#003366] text-xs sm:text-sm font-extrabold shadow-sm flex items-center gap-1.5 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar</span>
              </button>
            </div>
          </div>

          {/* Mobile Branch Strip */}
          <div className="md:hidden pb-2 flex items-center justify-between text-xs text-blue-100 border-t border-white/15 pt-1.5">
            <span className="flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  isHeadOffice ? 'bg-[#FDB813]' : 'bg-emerald-400'
                }`}
              />
              Unit Aktif:
            </span>
            <span className="font-bold text-[#FDB813] truncate max-w-[65%]">
              {currentUser.code} - {currentUser.name}
            </span>
          </div>
        </div>

        {/* DESKTOP TOP NAVIGATION TABS */}
        <div className="hidden md:block bg-[#001F3F]/85 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center gap-2 py-2">
            {navItems.map((item) => (
              <NavTabButton
                key={item.id}
                active={activeMenu === item.id}
                onClick={() => setActiveMenu(item.id)}
                icon={item.icon}
                label={item.label}
              />
            ))}
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6">
        {activeMenu === 'input' && !isHeadOffice && (
          <PipelineInputSection
            currentUser={currentUser}
            marketers={marketers}
            pipelines={pipelines}
            setPipelines={setPipelines}
            showToast={showToast}
            setConfirmModal={setConfirmModal}
            onNavigateDashboard={() => setActiveMenu('dashboard')}
          />
        )}

        {activeMenu === 'master' && (
          <MasterDataSection
            currentUser={currentUser}
            isHeadOffice={isHeadOffice}
            marketers={marketers}
            setMarketers={setMarketers}
            targets={targets}
            setTargets={setTargets}
            pipelines={pipelines}
            showToast={showToast}
            setConfirmModal={setConfirmModal}
            onResetReference={handleResetToExcelReference}
          />
        )}

        {activeMenu === 'dashboard' && (
          <DashboardSection
            currentUser={currentUser}
            isHeadOffice={isHeadOffice}
            marketers={marketers}
            pipelines={pipelines}
            setPipelines={setPipelines}
            targets={targets}
            showToast={showToast}
            setConfirmModal={setConfirmModal}
          />
        )}
      </main>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className={`grid ${navItems.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} max-w-lg mx-auto`}>
          {navItems.map((item) => {
            const isActive = activeMenu === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveMenu(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`min-h-[64px] py-2 px-1 flex flex-col items-center justify-center gap-1 transition-all relative cursor-pointer ${
                  isActive
                    ? 'text-[#003366] font-extrabold'
                    : 'text-slate-500 hover:text-slate-800 font-medium'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 inset-x-6 h-1 rounded-b-full bg-[#0066B3]" />
                )}
                <div
                  className={`p-1.5 rounded-xl transition-colors ${
                    isActive ? 'bg-[#003366] text-[#FDB813] shadow-xs' : 'bg-transparent'
                  }`}
                >
                  {item.icon}
                </div>
                <span className="text-[11px] leading-tight text-center truncate max-w-full px-1">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* FOOTER (DESKTOP) */}
      <footer className="hidden md:block bg-white border-t border-slate-200 py-4 mt-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between text-xs text-slate-500 gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#003366]">bank bjb</span>
            <span>•</span>
            <span>Monitoring Pipeline Sales Produk Dana (Referensi Data Pemasar Kanwil 1 Fix)</span>
          </div>
          <div>Tandamata Untuk Negeri</div>
        </div>
      </footer>

      {toast && <ToastBanner toast={toast} onClose={() => setToast(null)} />}
      {confirmModal && <ConfirmationDialog modal={confirmModal} onCancel={() => setConfirmModal(null)} />}
    </div>
  );
}

// ============================================================================
// MENU 1: INPUT & UPDATE PIPELINE (MOBILE CARDS + DESKTOP TABLE)
// ============================================================================
function PipelineInputSection({
  currentUser,
  marketers,
  pipelines,
  setPipelines,
  showToast,
  setConfirmModal,
  onNavigateDashboard
}) {
  const activeBranchCode = currentUser.code;
  const activeBranchObj = useMemo(
    () => BRANCHES.find((b) => b.code === activeBranchCode) || currentUser,
    [activeBranchCode, currentUser]
  );

  const availableMarketers = useMemo(() => {
    return marketers.filter((m) => m.branchCode === activeBranchCode);
  }, [marketers, activeBranchCode]);

  const [selectedMarketerId, setSelectedMarketerId] = useState('');

  useEffect(() => {
    if (availableMarketers.length > 0) {
      const stillExists = availableMarketers.some((m) => m.id === selectedMarketerId);
      if (!stillExists) {
        setSelectedMarketerId(availableMarketers[0].id);
      }
    } else {
      setSelectedMarketerId('');
    }
  }, [availableMarketers, selectedMarketerId]);

  const selectedMarketer = useMemo(
    () => availableMarketers.find((m) => m.id === selectedMarketerId) || null,
    [availableMarketers, selectedMarketerId]
  );

  const officeUnitOptions = useMemo(() => {
    return activeBranchObj?.kcpList || [`KC ${activeBranchObj?.name}`];
  }, [activeBranchObj]);

  const marketerPipelines = useMemo(() => {
    if (!selectedMarketerId) return [];
    return pipelines.filter((p) => p.marketerId === selectedMarketerId);
  }, [pipelines, selectedMarketerId]);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const createEmptyDraftRow = () => ({
    tempId: 'draft-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
    customerName: '',
    officeUnit: officeUnitOptions[0] || '',
    amountFormatted: '',
    product: 'Tabungan',
    month: CURRENT_MONTH_NAME,
    status: 'Pipeline',
    notes: ''
  });

  const [draftRows, setDraftRows] = useState([]);
  const [sessionSubmittedCount, setSessionSubmittedCount] = useState(0);
  const [doneSummaryModal, setDoneSummaryModal] = useState(false);

  useEffect(() => {
    setDraftRows([]);
    setEditingId(null);
    setSessionSubmittedCount(0);
  }, [selectedMarketerId]);

  const handleAddDraftRow = () => {
    if (!selectedMarketer) {
      showToast('Pilih Nama Pemasar terlebih dahulu sebelum menambah pipeline.', 'error');
      return;
    }
    setDraftRows((prev) => [...prev, createEmptyDraftRow()]);
  };

  const handleDraftChange = (tempId, field, value) => {
    setDraftRows((prev) =>
      prev.map((row) => {
        if (row.tempId !== tempId) return row;
        if (field === 'amountFormatted') {
          const num = parseFormattedNumber(value);
          return { ...row, amountFormatted: num > 0 ? formatRupiah(num) : '' };
        }
        if (field === 'notes') {
          return { ...row, notes: value.slice(0, 30) };
        }
        return { ...row, [field]: value };
      })
    );
  };

  const handleRemoveDraftRow = (tempId) => {
    setDraftRows((prev) => prev.filter((r) => r.tempId !== tempId));
  };

  const handleSubmitDraftRow = (draft) => {
    if (!draft.customerName.trim()) {
      showToast('Nama Nasabah wajib diisi!', 'error');
      return;
    }
    const nominal = parseFormattedNumber(draft.amountFormatted);
    if (nominal <= 0) {
      showToast('Nominal Dana (Rp) harus lebih dari 0!', 'error');
      return;
    }

    const newPipeline = {
      id: 'pip-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      branchCode: activeBranchCode,
      marketerId: selectedMarketer.id,
      customerName: draft.customerName.trim(),
      officeUnit: draft.officeUnit || officeUnitOptions[0],
      amount: nominal,
      product: draft.product,
      month: draft.month,
      status: draft.status,
      notes: draft.notes.trim().slice(0, 30)
    };

    setPipelines((prev) => [...prev, newPipeline]);
    setDraftRows((prev) => prev.filter((r) => r.tempId !== draft.tempId));
    setSessionSubmittedCount((c) => c + 1);
    showToast(`Pipeline "${newPipeline.customerName}" berhasil disimpan!`);
  };

  const startEditRow = (item) => {
    setEditingId(item.id);
    setEditForm({
      ...item,
      amountFormatted: formatRupiah(item.amount)
    });
  };

  const handleSaveEditRow = () => {
    if (!editForm.customerName.trim()) {
      showToast('Nama Nasabah tidak boleh kosong.', 'error');
      return;
    }
    const nominal = parseFormattedNumber(editForm.amountFormatted);
    if (nominal <= 0) {
      showToast('Nominal Dana harus lebih dari 0.', 'error');
      return;
    }

    setPipelines((prev) =>
      prev.map((p) =>
        p.id === editingId
          ? {
              ...p,
              customerName: editForm.customerName.trim(),
              officeUnit: editForm.officeUnit,
              amount: nominal,
              product: editForm.product,
              month: editForm.month,
              status: editForm.status,
              notes: (editForm.notes || '').slice(0, 30)
            }
          : p
      )
    );
    setEditingId(null);
    setEditForm(null);
    showToast('Perubahan data pipeline berhasil disimpan.');
  };

  const handleDeleteExistingRow = (item) => {
    setConfirmModal({
      title: 'Hapus Data Pipeline?',
      message: `Anda yakin ingin menghapus pipeline nasabah "${item.customerName}" sebesar ${formatRupiahFull(
        item.amount
      )}?`,
      confirmText: 'Hapus Pipeline',
      danger: true,
      onConfirm: () => {
        setPipelines((prev) => prev.filter((p) => p.id !== item.id));
        setConfirmModal(null);
        showToast('Data pipeline telah dihapus.', 'info');
      }
    });
  };

  const handleDoneSession = () => {
    if (draftRows.length > 0) {
      showToast(
        'Masih ada form input baru yang belum di-Submit. Klik Submit terlebih dahulu atau hapus form kosong.',
        'error'
      );
      return;
    }
    if (editingId) {
      setEditingId(null);
      setEditForm(null);
    }
    setDoneSummaryModal(true);
  };

  const totalMarketerPipeline = marketerPipelines.reduce((sum, item) => sum + item.amount, 0);
  const totalMarketerClosing = marketerPipelines
    .filter((i) => i.status === 'Closing')
    .reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header & Pilih Nama Pemasar */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0066B3] mb-1">
              <FileSpreadsheet className="w-4 h-4" />
              <span>Input & Update Pipeline Dana</span>
            </div>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#003366]">
              Kelola Prospek Nasabah
            </h2>
          </div>

          {selectedMarketer && (
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div>
                <div className="text-[11px] text-slate-500 font-semibold">Total Pipeline</div>
                <div className="text-sm sm:text-base font-extrabold text-[#003366]">
                  {formatCompactRupiah(totalMarketerPipeline)}
                </div>
              </div>
              <div className="hidden sm:block h-8 w-px bg-slate-200" />
              <div className="border-l sm:border-l-0 pl-2.5 sm:pl-0 border-slate-200">
                <div className="text-[11px] text-slate-500 font-semibold">Sudah Closing</div>
                <div className="text-sm sm:text-base font-extrabold text-emerald-600">
                  {formatCompactRupiah(totalMarketerClosing)}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dropdown Pilih Nama Pemasar + Jabatan */}
        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Pilih Nama Pemasar ({activeBranchObj.name} • {availableMarketers.length} Pemasar)
            </label>
          </div>
          {availableMarketers.length > 0 ? (
            <div className="space-y-2">
              <div className="relative">
                <Users className="w-5 h-5 text-[#0066B3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedMarketerId}
                  onChange={(e) => setSelectedMarketerId(e.target.value)}
                  className="w-full min-h-[48px] pl-11 pr-4 py-3 bg-blue-50/60 border-2 border-[#0066B3]/35 rounded-xl text-sm sm:text-base font-bold text-[#003366] focus:ring-2 focus:ring-[#0066B3] focus:outline-none"
                >
                  {availableMarketers.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} — ({m.role})
                    </option>
                  ))}
                </select>
              </div>
              {selectedMarketer && (
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200/80">
                  <span className="inline-flex items-center gap-1 font-bold text-[#003366]">
                    <Briefcase className="w-3.5 h-3.5 text-[#0066B3]" />
                    Jabatan:
                  </span>
                  <span className="font-semibold text-slate-800">{selectedMarketer.role}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-500">Cabang: {activeBranchObj.name}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs sm:text-sm">
              Belum ada data pemasar terdaftar di cabang ini. Tambahkan terlebih dahulu di menu{' '}
              <strong>Data Pemasar & Target</strong>.
            </div>
          )}
        </div>
      </div>

      {/* DAFTAR PIPELINE EKSISTING & INPUT BARU */}
      {selectedMarketer && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-[#003366] to-[#0066B3] text-white px-4 py-3.5 rounded-2xl shadow-sm flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-sm sm:text-base">
                Pipeline: {selectedMarketer.name}
              </h3>
              <p className="text-[11px] sm:text-xs text-blue-100">
                {selectedMarketer.role} • {marketerPipelines.length} Nasabah Terdaftar
              </p>
            </div>
            {sessionSubmittedCount > 0 && (
              <span className="px-3 py-1 rounded-full bg-emerald-500/25 border border-emerald-300/40 text-emerald-100 text-xs font-bold">
                +{sessionSubmittedCount} Tersimpan
              </span>
            )}
          </div>

          {/* MOBILE CARD LIST (< lg) */}
          <div className="lg:hidden space-y-3">
            {marketerPipelines.length === 0 && draftRows.length === 0 && (
              <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-400 text-sm">
                Belum ada pipeline untuk pemasar ini. Tekan tombol{' '}
                <strong className="text-[#003366]">+ Tambah Pipeline</strong> di bawah.
              </div>
            )}

            {marketerPipelines.map((item, idx) => {
              const isEditing = editingId === item.id;

              if (isEditing && editForm) {
                return (
                  <div
                    key={item.id}
                    className="bg-amber-50/90 rounded-2xl p-4 border-2 border-[#FDB813] shadow-md space-y-3.5"
                  >
                    <div className="flex items-center justify-between border-b border-amber-200 pb-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-amber-950">
                        Edit Pipeline #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setEditForm(null);
                        }}
                        className="p-1.5 rounded-lg bg-amber-200/70 text-amber-950 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Nama Nasabah
                      </label>
                      <input
                        type="text"
                        value={editForm.customerName}
                        onChange={(e) =>
                          setEditForm({ ...editForm, customerName: e.target.value })
                        }
                        className="w-full min-h-[44px] px-3 py-2.5 border border-amber-400 rounded-xl bg-white text-sm font-bold"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Kantor Cabang / KCP
                        </label>
                        <select
                          value={editForm.officeUnit}
                          onChange={(e) =>
                            setEditForm({ ...editForm, officeUnit: e.target.value })
                          }
                          className="w-full min-h-[44px] px-3 py-2.5 border border-amber-400 rounded-xl bg-white text-sm font-medium"
                        >
                          {officeUnitOptions.map((u) => (
                            <option key={u} value={u}>
                              {u}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Nominal Dana (Rp)
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={editForm.amountFormatted}
                          onChange={(e) => {
                            const num = parseFormattedNumber(e.target.value);
                            setEditForm({
                              ...editForm,
                              amountFormatted: num > 0 ? formatRupiah(num) : ''
                            });
                          }}
                          className="w-full min-h-[44px] px-3 py-2.5 border border-amber-400 rounded-xl bg-white text-sm font-mono font-extrabold text-right text-[#003366]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Produk
                        </label>
                        <select
                          value={editForm.product}
                          onChange={(e) =>
                            setEditForm({ ...editForm, product: e.target.value })
                          }
                          className="w-full min-h-[44px] px-2.5 py-2.5 border border-amber-400 rounded-xl bg-white text-xs font-bold"
                        >
                          {PRODUCTS.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Bulan
                        </label>
                        <select
                          value={editForm.month}
                          onChange={(e) => setEditForm({ ...editForm, month: e.target.value })}
                          className="w-full min-h-[44px] px-2.5 py-2.5 border border-amber-400 rounded-xl bg-white text-xs font-semibold"
                        >
                          {MONTHS.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          Status
                        </label>
                        <select
                          value={editForm.status}
                          onChange={(e) =>
                            setEditForm({ ...editForm, status: e.target.value })
                          }
                          className="w-full min-h-[44px] px-2.5 py-2.5 border border-amber-400 rounded-xl bg-white text-xs font-extrabold"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                        <span>Keterangan</span>
                        <span>{(editForm.notes || '').length}/30</span>
                      </div>
                      <input
                        type="text"
                        maxLength={30}
                        value={editForm.notes || ''}
                        onChange={(e) =>
                          setEditForm({ ...editForm, notes: e.target.value.slice(0, 30) })
                        }
                        className="w-full min-h-[44px] px-3 py-2.5 border border-amber-400 rounded-xl bg-white text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setEditForm(null);
                        }}
                        className="min-h-[44px] py-2.5 px-4 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold text-xs cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveEditRow}
                        className="min-h-[44px] py-2.5 px-4 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                        Simpan Perubahan
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div>
                        <h4 className="font-extrabold text-slate-900 text-sm leading-snug">
                          {item.customerName}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">{item.officeUnit}</p>
                      </div>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Nominal Dana
                      </span>
                      <span className="text-base font-mono font-extrabold text-[#003366]">
                        {formatRupiahFull(item.amount)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ProductBadge product={item.product} />
                      <span className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">
                        {item.month}
                      </span>
                    </div>
                  </div>

                  {item.notes && (
                    <p className="text-xs text-slate-600 bg-blue-50/40 px-3 py-1.5 rounded-lg border border-blue-100/60">
                      <span className="font-semibold text-slate-500">Ket:</span> {item.notes}
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => startEditRow(item)}
                      className="min-h-[44px] py-2 px-3 rounded-xl bg-blue-50 active:bg-blue-100 text-[#003366] font-bold text-xs flex items-center justify-center gap-1.5 border border-blue-200 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                      Edit Data
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteExistingRow(item)}
                      className="min-h-[44px] py-2 px-3 rounded-xl bg-rose-50 active:bg-rose-100 text-rose-600 font-bold text-xs flex items-center justify-center gap-1.5 border border-rose-200 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      Hapus
                    </button>
                  </div>
                </div>
              );
            })}

            {/* KARTU FORM INPUT BARU (DRAFT) DI HP */}
            {draftRows.map((draft, dIdx) => (
              <div
                key={draft.tempId}
                className="bg-blue-50/80 rounded-2xl p-4 border-2 border-dashed border-[#0066B3] shadow-sm space-y-3.5"
              >
                <div className="flex items-center justify-between border-b border-blue-200 pb-2">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#003366]">
                    <span className="w-6 h-6 rounded-full bg-[#0066B3] text-white flex items-center justify-center text-xs">
                      +{dIdx + 1}
                    </span>
                    Input Pipeline Baru
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveDraftRow(draft.tempId)}
                    className="p-1.5 rounded-lg bg-white text-rose-600 border border-rose-200 cursor-pointer"
                    title="Hapus form ini"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Nama Nasabah *
                  </label>
                  <input
                    type="text"
                    placeholder="Ketik nama nasabah / instansi..."
                    value={draft.customerName}
                    onChange={(e) =>
                      handleDraftChange(draft.tempId, 'customerName', e.target.value)
                    }
                    className="w-full min-h-[46px] px-3.5 py-2.5 border border-blue-300 rounded-xl bg-white text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#0066B3] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Kantor Cabang / KCP
                  </label>
                  <select
                    value={draft.officeUnit}
                    onChange={(e) => handleDraftChange(draft.tempId, 'officeUnit', e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 border border-blue-300 rounded-xl bg-white text-sm font-medium text-slate-800"
                  >
                    {officeUnitOptions.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Nominal Dana (Rp) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                      Rp
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="0"
                      value={draft.amountFormatted}
                      onChange={(e) =>
                        handleDraftChange(draft.tempId, 'amountFormatted', e.target.value)
                      }
                      className="w-full min-h-[46px] pl-10 pr-3.5 py-2.5 border border-blue-300 rounded-xl bg-white text-base font-mono font-extrabold text-right text-[#003366] focus:ring-2 focus:ring-[#0066B3] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Produk</label>
                    <select
                      value={draft.product}
                      onChange={(e) => handleDraftChange(draft.tempId, 'product', e.target.value)}
                      className="w-full min-h-[46px] px-2.5 py-2.5 border border-blue-300 rounded-xl bg-white text-xs font-bold text-slate-800"
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Bulan</label>
                    <select
                      value={draft.month}
                      onChange={(e) => handleDraftChange(draft.tempId, 'month', e.target.value)}
                      className="w-full min-h-[46px] px-2.5 py-2.5 border border-blue-300 rounded-xl bg-white text-xs font-semibold text-slate-800"
                    >
                      {MONTHS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Status</label>
                    <select
                      value={draft.status}
                      onChange={(e) => handleDraftChange(draft.tempId, 'status', e.target.value)}
                      className="w-full min-h-[46px] px-2.5 py-2.5 border border-blue-300 rounded-xl bg-white text-xs font-extrabold text-slate-800"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
                    <span>Keterangan Singkat</span>
                    <span className="text-slate-500">{draft.notes.length}/30</span>
                  </div>
                  <input
                    type="text"
                    maxLength={30}
                    placeholder="Maksimal 30 karakter..."
                    value={draft.notes}
                    onChange={(e) => handleDraftChange(draft.tempId, 'notes', e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 border border-blue-300 rounded-xl bg-white text-sm text-slate-800 focus:ring-2 focus:ring-[#0066B3] focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleSubmitDraftRow(draft)}
                  className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#003366] active:bg-[#002244] text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4 text-[#FDB813]" />
                  <span>Submit Pipeline Ini</span>
                </button>
              </div>
            ))}
          </div>

          {/* DESKTOP TABLE VIEW (>= lg) */}
          <div className="hidden lg:block bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    <th className="py-3.5 px-3 w-10 text-center">No</th>
                    <th className="py-3.5 px-3 min-w-[180px]">Nama Nasabah</th>
                    <th className="py-3.5 px-3 min-w-[155px]">Kantor Cabang / KCP</th>
                    <th className="py-3.5 px-3 min-w-[155px] text-right">Nominal Dana (Rp)</th>
                    <th className="py-3.5 px-3 min-w-[120px]">Produk</th>
                    <th className="py-3.5 px-3 min-w-[120px]">Bulan</th>
                    <th className="py-3.5 px-3 min-w-[115px]">Status</th>
                    <th className="py-3.5 px-3 min-w-[185px]">Keterangan (Maks 30)</th>
                    <th className="py-3.5 px-3 w-36 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {marketerPipelines.length === 0 && draftRows.length === 0 && (
                    <tr>
                      <td colSpan={9} className="py-10 text-center text-slate-400">
                        Belum ada data pipeline untuk pemasar ini. Klik tombol{' '}
                        <strong className="text-[#003366]">+ Tambah Pipeline</strong> di bawah
                        untuk mulai mengisi.
                      </td>
                    </tr>
                  )}

                  {marketerPipelines.map((item, idx) => {
                    const isEditing = editingId === item.id;

                    if (isEditing && editForm) {
                      return (
                        <tr key={item.id} className="bg-amber-50/70">
                          <td className="py-2.5 px-3 text-center font-bold text-slate-500">
                            {idx + 1}
                          </td>
                          <td className="py-2.5 px-3">
                            <input
                              type="text"
                              value={editForm.customerName}
                              onChange={(e) =>
                                setEditForm({ ...editForm, customerName: e.target.value })
                              }
                              className="w-full px-2.5 py-1.5 border border-amber-400 rounded-lg bg-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                            />
                          </td>
                          <td className="py-2.5 px-3">
                            <select
                              value={editForm.officeUnit}
                              onChange={(e) =>
                                setEditForm({ ...editForm, officeUnit: e.target.value })
                              }
                              className="w-full px-2 py-1.5 border border-amber-400 rounded-lg bg-white text-xs font-medium"
                            >
                              {officeUnitOptions.map((u) => (
                                <option key={u} value={u}>
                                  {u}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2.5 px-3">
                            <input
                              type="text"
                              value={editForm.amountFormatted}
                              onChange={(e) => {
                                const num = parseFormattedNumber(e.target.value);
                                setEditForm({
                                  ...editForm,
                                  amountFormatted: num > 0 ? formatRupiah(num) : ''
                                });
                              }}
                              className="w-full px-2.5 py-1.5 border border-amber-400 rounded-lg bg-white text-xs font-bold text-right"
                            />
                          </td>
                          <td className="py-2.5 px-3">
                            <select
                              value={editForm.product}
                              onChange={(e) =>
                                setEditForm({ ...editForm, product: e.target.value })
                              }
                              className="w-full px-2 py-1.5 border border-amber-400 rounded-lg bg-white text-xs font-medium"
                            >
                              {PRODUCTS.map((p) => (
                                <option key={p} value={p}>
                                  {p}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2.5 px-3">
                            <select
                              value={editForm.month}
                              onChange={(e) =>
                                setEditForm({ ...editForm, month: e.target.value })
                              }
                              className="w-full px-2 py-1.5 border border-amber-400 rounded-lg bg-white text-xs font-medium"
                            >
                              {MONTHS.map((m) => (
                                <option key={m} value={m}>
                                  {m}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2.5 px-3">
                            <select
                              value={editForm.status}
                              onChange={(e) =>
                                setEditForm({ ...editForm, status: e.target.value })
                              }
                              className="w-full px-2 py-1.5 border border-amber-400 rounded-lg bg-white text-xs font-bold"
                            >
                              {STATUS_OPTIONS.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2.5 px-3">
                            <div>
                              <input
                                type="text"
                                maxLength={30}
                                value={editForm.notes || ''}
                                onChange={(e) =>
                                  setEditForm({ ...editForm, notes: e.target.value.slice(0, 30) })
                                }
                                className="w-full px-2.5 py-1.5 border border-amber-400 rounded-lg bg-white text-xs"
                              />
                              <span className="text-[10px] text-slate-400 block text-right mt-0.5">
                                {(editForm.notes || '').length}/30
                              </span>
                            </div>
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                type="button"
                                onClick={handleSaveEditRow}
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                Simpan
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingId(null);
                                  setEditForm(null);
                                }}
                                className="p-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    }

                    return (
                      <tr key={item.id} className="hover:bg-slate-50/90 transition">
                        <td className="py-3 px-3 text-center text-xs font-semibold text-slate-500">
                          {idx + 1}
                        </td>
                        <td className="py-3 px-3 font-bold text-slate-800">{item.customerName}</td>
                        <td className="py-3 px-3 text-xs text-slate-600">{item.officeUnit}</td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-[#003366]">
                          {formatRupiah(item.amount)}
                        </td>
                        <td className="py-3 px-3">
                          <ProductBadge product={item.product} />
                        </td>
                        <td className="py-3 px-3 text-xs font-medium text-slate-700">
                          {item.month}
                        </td>
                        <td className="py-3 px-3">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="py-3 px-3 text-xs text-slate-500">
                          {item.notes || <span className="italic text-slate-300">-</span>}
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => startEditRow(item)}
                              className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#003366] text-xs font-bold flex items-center gap-1 transition cursor-pointer border border-blue-200"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteExistingRow(item)}
                              className="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold flex items-center gap-1 transition cursor-pointer border border-red-200"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {/* BARIS INPUT PIPELINE BARU (DESKTOP) */}
                  {draftRows.map((draft, dIdx) => (
                    <tr
                      key={draft.tempId}
                      className="bg-blue-50/70 border-t-2 border-dashed border-[#0066B3]/40"
                    >
                      <td className="py-3 px-3 text-center">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0066B3] text-white text-[11px] font-bold">
                          +{dIdx + 1}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <input
                          type="text"
                          placeholder="Nama Nasabah / Perusahaan..."
                          value={draft.customerName}
                          onChange={(e) =>
                            handleDraftChange(draft.tempId, 'customerName', e.target.value)
                          }
                          className="w-full px-2.5 py-2 border border-blue-300 rounded-lg bg-white text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-[#0066B3] focus:outline-none"
                        />
                      </td>
                      <td className="py-3 px-3">
                        <select
                          value={draft.officeUnit}
                          onChange={(e) =>
                            handleDraftChange(draft.tempId, 'officeUnit', e.target.value)
                          }
                          className="w-full px-2 py-2 border border-blue-300 rounded-lg bg-white text-xs font-medium text-slate-800"
                        >
                          {officeUnitOptions.map((u) => (
                            <option key={u} value={u}>
                              {u}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-3">
                        <input
                          type="text"
                          placeholder="0"
                          value={draft.amountFormatted}
                          onChange={(e) =>
                            handleDraftChange(draft.tempId, 'amountFormatted', e.target.value)
                          }
                          className="w-full px-2.5 py-2 border border-blue-300 rounded-lg bg-white text-xs font-mono font-bold text-right text-[#003366] focus:ring-2 focus:ring-[#0066B3] focus:outline-none"
                        />
                      </td>
                      <td className="py-3 px-3">
                        <select
                          value={draft.product}
                          onChange={(e) =>
                            handleDraftChange(draft.tempId, 'product', e.target.value)
                          }
                          className="w-full px-2 py-2 border border-blue-300 rounded-lg bg-white text-xs font-semibold text-slate-800"
                        >
                          {PRODUCTS.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-3">
                        <select
                          value={draft.month}
                          onChange={(e) => handleDraftChange(draft.tempId, 'month', e.target.value)}
                          className="w-full px-2 py-2 border border-blue-300 rounded-lg bg-white text-xs font-medium text-slate-800"
                        >
                          {MONTHS.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-3">
                        <select
                          value={draft.status}
                          onChange={(e) =>
                            handleDraftChange(draft.tempId, 'status', e.target.value)
                          }
                          className="w-full px-2 py-2 border border-blue-300 rounded-lg bg-white text-xs font-bold text-slate-800"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-3">
                        <div>
                          <input
                            type="text"
                            maxLength={30}
                            placeholder="Ket. singkat (maks 30)..."
                            value={draft.notes}
                            onChange={(e) =>
                              handleDraftChange(draft.tempId, 'notes', e.target.value)
                            }
                            className="w-full px-2.5 py-2 border border-blue-300 rounded-lg bg-white text-xs text-slate-800 focus:ring-2 focus:ring-[#0066B3] focus:outline-none"
                          />
                          <span className="text-[10px] text-slate-500 block text-right mt-0.5">
                            {draft.notes.length}/30
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleSubmitDraftRow(draft)}
                            className="px-3 py-2 rounded-lg bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold shadow-sm flex items-center gap-1 transition cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5 text-[#FDB813]" />
                            Submit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveDraftRow(draft.tempId)}
                            className="p-2 rounded-lg bg-slate-200 hover:bg-red-100 text-slate-600 hover:text-red-600 transition cursor-pointer"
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

          {/* BOTTOM ACTION BAR */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleAddDraftRow}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-50/70 hover:bg-blue-100 text-[#003366] border-2 border-dashed border-[#0066B3] font-extrabold text-sm shadow-xs transition cursor-pointer"
            >
              <Plus className="w-5 h-5 text-[#0066B3]" />
              <span>+ Tambah Pipeline</span>
            </button>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
              {draftRows.length > 0 && (
                <span className="text-xs text-amber-700 font-semibold text-center sm:text-right">
                  {draftRows.length} form baru belum di-Submit
                </span>
              )}
              <button
                type="button"
                onClick={handleDoneSession}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-sm shadow-md transition cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Done (Selesai Input)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI DONE */}
      {doneSummaryModal && selectedMarketer && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-center text-slate-900">
              Pengisian Pipeline Selesai!
            </h3>
            <p className="text-sm text-slate-600 text-center mt-2">
              Seluruh data pipeline untuk pemasar <strong>{selectedMarketer.name}</strong> (
              {activeBranchObj.name}) telah tersimpan ke sistem.
            </p>

            <div className="bg-slate-50 rounded-2xl p-4 my-5 space-y-2 border border-slate-200 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Total Nasabah Pipeline:</span>
                <span className="font-bold text-slate-800">{marketerPipelines.length} Nasabah</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Akumulasi Nominal Pipeline:</span>
                <span className="font-bold text-[#003366]">
                  {formatRupiahFull(totalMarketerPipeline)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Terealisasi (Closing):</span>
                <span className="font-bold text-emerald-600">
                  {formatRupiahFull(totalMarketerClosing)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDoneSummaryModal(false)}
                className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                Lanjut Input Lagi
              </button>
              <button
                type="button"
                onClick={() => {
                  setDoneSummaryModal(false);
                  onNavigateDashboard();
                }}
                className="py-2.5 px-4 rounded-xl bg-[#003366] hover:bg-[#002244] text-white font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                Lihat Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MENU 2: UPDATE DATA PEMASAR & KEKURANGAN TARGET BULANAN
// ============================================================================
function MasterDataSection({
  currentUser,
  isHeadOffice,
  marketers,
  setMarketers,
  targets,
  setTargets,
  pipelines,
  showToast,
  setConfirmModal,
  onResetReference
}) {
  const [subTab, setSubTab] = useState('marketers');
  const [branchFilter, setBranchFilter] = useState(isHeadOffice ? 'ALL' : currentUser.code);
  const [searchMarketer, setSearchMarketer] = useState('');

  const [newMarketerName, setNewMarketerName] = useState('');
  const [newMarketerRole, setNewMarketerRole] = useState('Relationship Officer Konsumer');
  const [newMarketerBranch, setNewMarketerBranch] = useState(
    isHeadOffice ? '0075' : currentUser.code
  );
  const [newMarketerUnit, setNewMarketerUnit] = useState('');

  useEffect(() => {
    const bObj = BRANCHES.find((b) => b.code === newMarketerBranch);
    if (bObj && bObj.kcpList.length > 0) {
      setNewMarketerUnit(bObj.kcpList[0]);
    }
  }, [newMarketerBranch]);

  const [editingMarketerId, setEditingMarketerId] = useState(null);
  const [editMarketerData, setEditMarketerData] = useState({
    name: '',
    role: 'Relationship Officer Konsumer',
    unit: '',
    branchCode: ''
  });

  const [targetBranchCode, setTargetBranchCode] = useState(
    isHeadOffice ? '0075' : currentUser.code
  );
  const [targetMonth, setTargetMonth] = useState(CURRENT_MONTH_NAME);
  const [targetAmountInput, setTargetAmountInput] = useState('');

  useEffect(() => {
    const existing = targets.find(
      (t) => t.branchCode === targetBranchCode && t.month === targetMonth
    );
    setTargetAmountInput(existing ? formatRupiah(existing.targetShortfall) : '');
  }, [targetBranchCode, targetMonth, targets]);

  const filteredMarketers = useMemo(() => {
    return marketers.filter((m) => {
      if (isHeadOffice) {
        if (branchFilter !== 'ALL' && m.branchCode !== branchFilter) return false;
      } else {
        if (m.branchCode !== currentUser.code) return false;
      }
      if (
        searchMarketer.trim() &&
        !m.name.toLowerCase().includes(searchMarketer.trim().toLowerCase()) &&
        !(m.role || '').toLowerCase().includes(searchMarketer.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [marketers, isHeadOffice, branchFilter, currentUser.code, searchMarketer]);

  const handleAddMarketer = (e) => {
    e.preventDefault();
    if (!newMarketerName.trim()) {
      showToast('Nama Pemasar wajib diisi!', 'error');
      return;
    }
    const branchCodeToUse = isHeadOffice ? newMarketerBranch : currentUser.code;
    const branchObj = BRANCHES.find((b) => b.code === branchCodeToUse);

    const created = {
      id: 'mkt-' + Date.now(),
      branchCode: branchCodeToUse,
      name: newMarketerName.trim().toUpperCase(),
      role: newMarketerRole,
      unit: newMarketerUnit || branchObj?.kcpList?.[0] || branchObj?.name || branchCodeToUse
    };

    setMarketers((prev) => [created, ...prev]);
    setNewMarketerName('');
    showToast(`Pemasar "${created.name}" (${created.role}) berhasil ditambahkan.`);
  };

  const handleStartEditMarketer = (m) => {
    setEditingMarketerId(m.id);
    setEditMarketerData({
      name: m.name,
      role: m.role || 'Relationship Officer Konsumer',
      unit: m.unit,
      branchCode: m.branchCode
    });
  };

  const handleSaveEditMarketer = () => {
    if (!editMarketerData.name.trim()) {
      showToast('Nama pemasar tidak boleh kosong.', 'error');
      return;
    }
    setMarketers((prev) =>
      prev.map((m) =>
        m.id === editingMarketerId
          ? {
              ...m,
              name: editMarketerData.name.trim().toUpperCase(),
              role: editMarketerData.role,
              unit: editMarketerData.unit,
              branchCode: editMarketerData.branchCode
            }
          : m
      )
    );
    setEditingMarketerId(null);
    showToast('Data pemasar berhasil diperbarui.');
  };

  const handleDeleteMarketer = (m) => {
    const relatedCount = pipelines.filter((p) => p.marketerId === m.id).length;
    setConfirmModal({
      title: 'Hapus Data Pemasar?',
      message:
        relatedCount > 0
          ? `Pemasar "${m.name}" memiliki ${relatedCount} data pipeline. Menghapus pemasar akan tetap menyimpan riwayat pipeline namun tidak muncul di pilihan input baru. Lanjutkan?`
          : `Anda yakin ingin menghapus pemasar "${m.name}" dari daftar?`,
      confirmText: 'Ya, Hapus',
      danger: true,
      onConfirm: () => {
        setMarketers((prev) => prev.filter((item) => item.id !== m.id));
        setConfirmModal(null);
        showToast(`Pemasar "${m.name}" telah dihapus.`, 'info');
      }
    });
  };

  const handleSaveTarget = (e) => {
    e.preventDefault();
    const numericTarget = parseFormattedNumber(targetAmountInput);
    const branchToSave = isHeadOffice ? targetBranchCode : currentUser.code;

    setTargets((prev) => {
      const idx = prev.findIndex(
        (t) => t.branchCode === branchToSave && t.month === targetMonth
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], targetShortfall: numericTarget };
        return updated;
      }
      return [
        ...prev,
        { branchCode: branchToSave, month: targetMonth, targetShortfall: numericTarget }
      ];
    });

    const bName = BRANCHES.find((b) => b.code === branchToSave)?.name || branchToSave;
    showToast(
      `Kekurangan Target ${bName} bulan ${targetMonth} disimpan: ${formatRupiahFull(numericTarget)}`
    );
  };

  const visibleTargets = useMemo(() => {
    const list = isHeadOffice
      ? branchFilter === 'ALL'
        ? targets
        : targets.filter((t) => t.branchCode === branchFilter)
      : targets.filter((t) => t.branchCode === currentUser.code);

    return [...list].sort((a, b) => {
      if (a.branchCode !== b.branchCode) return a.branchCode.localeCompare(b.branchCode);
      return MONTHS.indexOf(a.month) - MONTHS.indexOf(b.month);
    });
  }, [targets, isHeadOffice, branchFilter, currentUser.code]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0066B3] mb-1">
              <Users className="w-4 h-4" />
              <span>Administrasi SDM Pemasar & Target DPK</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#003366]">
              Update Data Pemasar & Kekurangan Target Bulanan
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setSubTab('marketers')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                  subTab === 'marketers'
                    ? 'bg-[#003366] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1. Data Pemasar ({filteredMarketers.length})
              </button>
              <button
                type="button"
                onClick={() => setSubTab('targets')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                  subTab === 'targets'
                    ? 'bg-[#003366] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                2. Kekurangan Target Bulanan
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          {isHeadOffice ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-slate-500 uppercase">
                Filter Cabang:
              </span>
              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800"
              >
                <option value="ALL">Semua Unit Kerja (All - {marketers.length} Pemasar)</option>
                {BRANCHES.map((b) => (
                  <option key={b.code} value={b.code}>
                    {b.code} - {b.name}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="text-xs text-slate-500">
              Sumber Master: <strong className="text-[#003366]">Data Pemasar Kanwil 1 Fix.xlsx</strong>
            </div>
          )}

          <button
            type="button"
            onClick={onResetReference}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-[#FDB813] text-xs font-bold transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset ke Data Referensi Excel</span>
          </button>
        </div>
      </div>

      {/* BAGIAN A: KELOLA DATA PEMASAR */}
      {subTab === 'marketers' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 h-fit">
            <h3 className="font-extrabold text-[#003366] text-base mb-1 flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#FDB813]" />
              Tambah Pemasar Baru
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Daftarkan Relationship Officer Konsumer atau Pemimpin KCP ke cabang.
            </p>

            <form onSubmit={handleAddMarketer} className="space-y-3.5">
              {isHeadOffice && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Kantor Cabang
                  </label>
                  <select
                    value={newMarketerBranch}
                    onChange={(e) => setNewMarketerBranch(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b.code} value={b.code}>
                        {b.code} - {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Nama Lengkap Pemasar
                </label>
                <input
                  type="text"
                  placeholder="Contoh: RINA KARTIKA SARI"
                  value={newMarketerName}
                  onChange={(e) => setNewMarketerName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#0066B3] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Jabatan Pemasar
                </label>
                <select
                  value={newMarketerRole}
                  onChange={(e) => setNewMarketerRole(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium"
                >
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Unit Kerja / KCP
                </label>
                <select
                  value={newMarketerUnit}
                  onChange={(e) => setNewMarketerUnit(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium"
                >
                  {(
                    BRANCHES.find(
                      (b) => b.code === (isHeadOffice ? newMarketerBranch : currentUser.code)
                    )?.kcpList || []
                  ).map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#003366] hover:bg-[#002244] text-white font-bold text-sm shadow-sm transition cursor-pointer"
              >
                + Simpan Data Pemasar
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-4 sm:px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-[#003366] text-base">Daftar Pemasar Terdaftar</h3>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-[#003366]">
                  {filteredMarketers.length} Orang
                </span>
              </div>
              <div className="relative w-full sm:w-60">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari nama / jabatan..."
                  value={searchMarketer}
                  onChange={(e) => setSearchMarketer(e.target.value)}
                  className="w-full min-h-[38px] pl-9 pr-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-medium"
                />
              </div>
            </div>

            {/* MOBILE CARDS PEMASAR (< md) */}
            <div className="md:hidden divide-y divide-slate-200 max-h-[600px] overflow-y-auto">
              {filteredMarketers.map((m, idx) => {
                const branchInfo = BRANCHES.find((b) => b.code === m.branchCode);
                const isEditing = editingMarketerId === m.id;

                if (isEditing) {
                  const editBranchObj = BRANCHES.find(
                    (b) => b.code === editMarketerData.branchCode
                  );
                  return (
                    <div key={m.id} className="p-4 bg-amber-50/80 space-y-3">
                      <div className="text-xs font-extrabold text-amber-950">
                        Edit Data Pemasar #{idx + 1}
                      </div>
                      <input
                        type="text"
                        value={editMarketerData.name}
                        onChange={(e) =>
                          setEditMarketerData({ ...editMarketerData, name: e.target.value })
                        }
                        className="w-full min-h-[44px] px-3 py-2 border border-amber-400 rounded-xl bg-white text-sm font-bold"
                      />
                      <select
                        value={editMarketerData.role}
                        onChange={(e) =>
                          setEditMarketerData({ ...editMarketerData, role: e.target.value })
                        }
                        className="w-full min-h-[44px] px-3 py-2 border border-amber-400 rounded-xl bg-white text-xs font-semibold"
                      >
                        {ROLE_OPTIONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      {isHeadOffice && (
                        <select
                          value={editMarketerData.branchCode}
                          onChange={(e) => {
                            const newCode = e.target.value;
                            const bObj = BRANCHES.find((b) => b.code === newCode);
                            setEditMarketerData({
                              ...editMarketerData,
                              branchCode: newCode,
                              unit: bObj?.kcpList?.[0] || ''
                            });
                          }}
                          className="w-full min-h-[44px] px-3 py-2 border border-amber-400 rounded-xl bg-white text-sm"
                        >
                          {BRANCHES.map((b) => (
                            <option key={b.code} value={b.code}>
                              {b.code} - {b.name}
                            </option>
                          ))}
                        </select>
                      )}
                      <select
                        value={editMarketerData.unit}
                        onChange={(e) =>
                          setEditMarketerData({ ...editMarketerData, unit: e.target.value })
                        }
                        className="w-full min-h-[44px] px-3 py-2 border border-amber-400 rounded-xl bg-white text-sm"
                      >
                        {(editBranchObj?.kcpList || [editMarketerData.unit]).map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingMarketerId(null)}
                          className="min-h-[44px] rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={handleSaveEditMarketer}
                          className="min-h-[44px] rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                        >
                          Simpan
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={m.id} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-extrabold text-slate-900 text-sm">{m.name}</div>
                        <div className="text-xs font-semibold text-[#0066B3] mt-0.5">
                          {m.role}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {m.branchCode} - {branchInfo?.name} • {m.unit}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleStartEditMarketer(m)}
                        className="min-h-[42px] rounded-xl bg-blue-50 text-[#003366] text-xs font-bold border border-blue-200 flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMarketer(m)}
                        className="min-h-[42px] rounded-xl bg-rose-50 text-rose-600 text-xs font-bold border border-rose-200 flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Hapus
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* DESKTOP TABLE PEMASAR (>= md) */}
            <div className="hidden md:block overflow-x-auto max-h-[620px] overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 z-10">
                  <tr className="bg-slate-100 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    <th className="py-3 px-4 w-10">No</th>
                    <th className="py-3 px-4">Nama Pemasar</th>
                    <th className="py-3 px-4">Jabatan</th>
                    <th className="py-3 px-4">Kantor Cabang & Unit</th>
                    <th className="py-3 px-4 text-center w-36">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredMarketers.map((m, idx) => {
                    const branchInfo = BRANCHES.find((b) => b.code === m.branchCode);
                    const isEditing = editingMarketerId === m.id;

                    if (isEditing) {
                      const editBranchObj = BRANCHES.find(
                        (b) => b.code === editMarketerData.branchCode
                      );
                      return (
                        <tr key={m.id} className="bg-amber-50/70">
                          <td className="py-3 px-4 text-xs text-slate-500">{idx + 1}</td>
                          <td className="py-3 px-4">
                            <input
                              type="text"
                              value={editMarketerData.name}
                              onChange={(e) =>
                                setEditMarketerData({ ...editMarketerData, name: e.target.value })
                              }
                              className="w-full px-2.5 py-1.5 border border-amber-400 rounded-lg bg-white text-xs font-bold"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <select
                              value={editMarketerData.role}
                              onChange={(e) =>
                                setEditMarketerData({ ...editMarketerData, role: e.target.value })
                              }
                              className="w-full px-2 py-1.5 border border-amber-400 rounded-lg bg-white text-xs"
                            >
                              {ROLE_OPTIONS.map((r) => (
                                <option key={r} value={r}>
                                  {r}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3 px-4 space-y-1">
                            {isHeadOffice && (
                              <select
                                value={editMarketerData.branchCode}
                                onChange={(e) => {
                                  const newCode = e.target.value;
                                  const bObj = BRANCHES.find((b) => b.code === newCode);
                                  setEditMarketerData({
                                    ...editMarketerData,
                                    branchCode: newCode,
                                    unit: bObj?.kcpList?.[0] || ''
                                  });
                                }}
                                className="w-full px-2 py-1 border border-amber-400 rounded-lg bg-white text-xs"
                              >
                                {BRANCHES.map((b) => (
                                  <option key={b.code} value={b.code}>
                                    {b.code} - {b.name}
                                  </option>
                                ))}
                              </select>
                            )}
                            <select
                              value={editMarketerData.unit}
                              onChange={(e) =>
                                setEditMarketerData({ ...editMarketerData, unit: e.target.value })
                              }
                              className="w-full px-2 py-1 border border-amber-400 rounded-lg bg-white text-xs"
                            >
                              {(editBranchObj?.kcpList || [editMarketerData.unit]).map((u) => (
                                <option key={u} value={u}>
                                  {u}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                type="button"
                                onClick={handleSaveEditMarketer}
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                              >
                                Simpan
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingMarketerId(null)}
                                className="p-1.5 rounded-lg bg-slate-200 text-slate-700 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    }

                    return (
                      <tr key={m.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 text-xs text-slate-500">{idx + 1}</td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-800">{m.name}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                              (m.role || '').includes('Pemimpin')
                                ? 'bg-amber-100 text-amber-950 border border-amber-200'
                                : 'bg-blue-50 text-[#003366] border border-blue-100'
                            }`}
                          >
                            {m.role}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-xs font-semibold text-[#003366]">
                            {m.branchCode} - {branchInfo?.name}
                          </div>
                          <div className="text-[11px] text-slate-500">{m.unit}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleStartEditMarketer(m)}
                              className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#003366] text-xs font-bold border border-blue-200 cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteMarketer(m)}
                              className="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold border border-red-200 cursor-pointer"
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* BAGIAN B: KEKURANGAN TARGET BULANAN */}
      {subTab === 'targets' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 h-fit">
            <h3 className="font-extrabold text-[#003366] text-base mb-1 flex items-center gap-2">
              <Target className="w-5 h-5 text-[#FDB813]" />
              Input Kekurangan Target Bulanan
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Tetapkan nominal kekurangan target dana (DPK) cabang pada bulan berjalan sebagai acuan
              perhitungan Gap di Dashboard.
            </p>

            <form onSubmit={handleSaveTarget} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Kantor Cabang</label>
                {isHeadOffice ? (
                  <select
                    value={targetBranchCode}
                    onChange={(e) => setTargetBranchCode(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-[#003366]"
                  >
                    {BRANCHES.filter((b) => b.code !== '0000').map((b) => (
                      <option key={b.code} value={b.code}>
                        {b.code} - {b.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="px-3.5 py-3 bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-slate-700">
                    {currentUser.code} - {currentUser.name}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Pilih Bulan</label>
                <select
                  value={targetMonth}
                  onChange={(e) => setTargetMonth(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-800"
                >
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Nominal Kekurangan Target (Rp)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    Rp
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={targetAmountInput}
                    onChange={(e) => {
                      const num = parseFormattedNumber(e.target.value);
                      setTargetAmountInput(num > 0 ? formatRupiah(num) : '');
                    }}
                    className="w-full min-h-[48px] pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-base font-mono font-extrabold text-[#003366] text-right focus:ring-2 focus:ring-[#0066B3] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-gradient-to-r from-[#003366] to-[#0066B3] hover:from-[#002244] hover:to-[#005091] text-white font-bold text-sm shadow-sm transition cursor-pointer"
              >
                Simpan Kekurangan Target
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-4 sm:px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-extrabold text-[#003366] text-base">
                Rekap Kekurangan Target Cabang
              </h3>
              <span className="text-xs text-slate-500">Klik baris untuk edit</span>
            </div>

            {/* MOBILE CARDS TARGET (< md) */}
            <div className="md:hidden divide-y divide-slate-200">
              {visibleTargets.map((t) => {
                const bObj = BRANCHES.find((b) => b.code === t.branchCode);
                return (
                  <div
                    key={`${t.branchCode}-${t.month}`}
                    onClick={() => {
                      if (isHeadOffice) setTargetBranchCode(t.branchCode);
                      setTargetMonth(t.month);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-4 flex items-center justify-between gap-3 active:bg-blue-50 cursor-pointer"
                  >
                    <div>
                      <div className="font-bold text-sm text-[#003366]">
                        {t.branchCode} - {bObj?.name}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">Bulan: {t.month}</div>
                      <div className="text-sm font-mono font-extrabold text-slate-900 mt-1">
                        {formatRupiahFull(t.targetShortfall)}
                      </div>
                    </div>
                    <span className="px-3 py-2 rounded-xl bg-amber-50 text-amber-950 border border-[#FDB813] text-xs font-bold flex items-center gap-1 shrink-0">
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </span>
                  </div>
                );
              })}
            </div>

            {/* DESKTOP TABLE TARGET (>= md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/70 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    <th className="py-3 px-4">Kantor Cabang</th>
                    <th className="py-3 px-4">Bulan</th>
                    <th className="py-3 px-4 text-right">Kekurangan Target (Rp)</th>
                    <th className="py-3 px-4 text-center w-28">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {visibleTargets.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-400">
                        Belum ada data kekurangan target yang diinput.
                      </td>
                    </tr>
                  ) : (
                    visibleTargets.map((t) => {
                      const bObj = BRANCHES.find((b) => b.code === t.branchCode);
                      return (
                        <tr
                          key={`${t.branchCode}-${t.month}`}
                          onClick={() => {
                            if (isHeadOffice) setTargetBranchCode(t.branchCode);
                            setTargetMonth(t.month);
                          }}
                          className="hover:bg-blue-50/50 cursor-pointer transition"
                        >
                          <td className="py-3 px-4 font-bold text-[#003366]">
                            {t.branchCode} - {bObj?.name}
                          </td>
                          <td className="py-3 px-4 font-medium text-slate-700">{t.month}</td>
                          <td className="py-3 px-4 text-right font-mono font-extrabold text-slate-900">
                            {formatRupiahFull(t.targetShortfall)}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-950 border border-[#FDB813] text-xs font-bold">
                              <Edit3 className="w-3 h-3" /> Edit
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MENU 3: DASHBOARD MONITORING PIPELINE & EXPORT DATA
// ============================================================================
function DashboardSection({
  currentUser,
  isHeadOffice,
  marketers,
  pipelines,
  setPipelines,
  targets,
  showToast,
  setConfirmModal
}) {
  const [filterBranch, setFilterBranch] = useState(isHeadOffice ? 'ALL' : currentUser.code);
  const [filterMonth, setFilterMonth] = useState(CURRENT_MONTH_NAME);
  const [filterMarketer, setFilterMarketer] = useState('ALL');
  const [filterProduct, setFilterProduct] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchCustomer, setSearchCustomer] = useState('');

  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadMode, setDownloadMode] = useState('ALL');
  const [downloadMarketerId, setDownloadMarketerId] = useState('');
  const [downloadProduct, setDownloadProduct] = useState(PRODUCTS[0]);

  const [quickEditPipeline, setQuickEditPipeline] = useState(null);

  const scopedMarketers = useMemo(() => {
    const branchToCheck = isHeadOffice ? filterBranch : currentUser.code;
    if (branchToCheck === 'ALL') return marketers.filter((m) => m.branchCode !== '0000');
    return marketers.filter((m) => m.branchCode === branchToCheck);
  }, [marketers, isHeadOffice, filterBranch, currentUser.code]);

  useEffect(() => {
    if (filterMarketer !== 'ALL') {
      const exists = scopedMarketers.some((m) => m.id === filterMarketer);
      if (!exists) setFilterMarketer('ALL');
    }
  }, [scopedMarketers, filterMarketer]);

  const filteredPipelines = useMemo(() => {
    return pipelines.filter((item) => {
      if (!isHeadOffice && item.branchCode !== currentUser.code) return false;
      if (isHeadOffice && filterBranch !== 'ALL' && item.branchCode !== filterBranch) return false;
      if (filterMonth !== 'ALL' && item.month !== filterMonth) return false;
      if (filterMarketer !== 'ALL' && item.marketerId !== filterMarketer) return false;
      if (filterProduct !== 'ALL' && item.product !== filterProduct) return false;
      if (filterStatus !== 'ALL' && item.status !== filterStatus) return false;
      if (
        searchCustomer.trim() &&
        !item.customerName.toLowerCase().includes(searchCustomer.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [
    pipelines,
    isHeadOffice,
    currentUser.code,
    filterBranch,
    filterMonth,
    filterMarketer,
    filterProduct,
    filterStatus,
    searchCustomer
  ]);

  const totalTargetShortfall = useMemo(() => {
    return targets
      .filter((t) => {
        if (!isHeadOffice && t.branchCode !== currentUser.code) return false;
        if (isHeadOffice && filterBranch !== 'ALL' && t.branchCode !== filterBranch) return false;
        if (filterMonth !== 'ALL' && t.month !== filterMonth) return false;
        return true;
      })
      .reduce((sum, t) => sum + (Number(t.targetShortfall) || 0), 0);
  }, [targets, isHeadOffice, currentUser.code, filterBranch, filterMonth]);

  const metrics = useMemo(() => {
    const baseItems = pipelines.filter((item) => {
      if (!isHeadOffice && item.branchCode !== currentUser.code) return false;
      if (isHeadOffice && filterBranch !== 'ALL' && item.branchCode !== filterBranch) return false;
      if (filterMonth !== 'ALL' && item.month !== filterMonth) return false;
      if (filterMarketer !== 'ALL' && item.marketerId !== filterMarketer) return false;
      if (filterProduct !== 'ALL' && item.product !== filterProduct) return false;
      return true;
    });

    const pipelineAll = baseItems.reduce((sum, i) => sum + i.amount, 0);
    const closingItems = baseItems.filter((i) => i.status === 'Closing');
    const openPipelineItems = baseItems.filter((i) => i.status === 'Pipeline');

    const pipelineClosing = closingItems.reduce((sum, i) => sum + i.amount, 0);
    const remainingPipeline = openPipelineItems.reduce((sum, i) => sum + i.amount, 0);

    const gapToTarget = pipelineClosing - totalTargetShortfall;
    const achievementPct =
      totalTargetShortfall > 0 ? (pipelineClosing / totalTargetShortfall) * 100 : 0;
    const closingRatioPct = pipelineAll > 0 ? (pipelineClosing / pipelineAll) * 100 : 0;

    return {
      pipelineAll,
      totalNoa: baseItems.length,
      pipelineClosing,
      closingNoa: closingItems.length,
      remainingPipeline,
      remainingNoa: openPipelineItems.length,
      gapToTarget,
      achievementPct,
      closingRatioPct
    };
  }, [
    pipelines,
    isHeadOffice,
    currentUser.code,
    filterBranch,
    filterMonth,
    filterMarketer,
    filterProduct,
    totalTargetShortfall
  ]);

  const productBreakdown = useMemo(() => {
    return PRODUCTS.map((prod) => {
      const items = filteredPipelines.filter((p) => p.product === prod);
      const total = items.reduce((s, i) => s + i.amount, 0);
      const closing = items.filter((i) => i.status === 'Closing').reduce((s, i) => s + i.amount, 0);
      const open = items.filter((i) => i.status === 'Pipeline').reduce((s, i) => s + i.amount, 0);
      return { product: prod, total, closing, open, count: items.length };
    });
  }, [filteredPipelines]);

  const handleExecuteDownload = () => {
    let dataToExport = pipelines.filter((p) => {
      if (!isHeadOffice && p.branchCode !== currentUser.code) return false;
      if (isHeadOffice && filterBranch !== 'ALL' && p.branchCode !== filterBranch) return false;
      return true;
    });

    let fileTag = 'All';

    if (downloadMode === 'MARKETER') {
      if (!downloadMarketerId) {
        showToast('Pilih Nama Pemasar terlebih dahulu untuk di-download.', 'error');
        return;
      }
      dataToExport = dataToExport.filter((p) => p.marketerId === downloadMarketerId);
      const mName = marketers.find((m) => m.id === downloadMarketerId)?.name || 'Pemasar';
      fileTag = `Pemasar_${mName.replace(/\s+/g, '_')}`;
    } else if (downloadMode === 'PRODUCT') {
      dataToExport = dataToExport.filter((p) => p.product === downloadProduct);
      fileTag = `Produk_${downloadProduct}`;
    }

    if (dataToExport.length === 0) {
      showToast('Tidak ada data yang sesuai dengan kriteria download tersebut.', 'error');
      return;
    }

    const headers = [
      'No',
      'Kode Cabang',
      'Nama Kantor Cabang',
      'Nama Pemasar',
      'Jabatan Pemasar',
      'Nama Nasabah',
      'Kantor Cabang / KCP',
      'Nominal Dana (Rp)',
      'Produk',
      'Bulan',
      'Status',
      'Keterangan'
    ];

    const rows = dataToExport.map((item, idx) => {
      const bName = BRANCHES.find((b) => b.code === item.branchCode)?.name || item.branchCode;
      const mObj = marketers.find((m) => m.id === item.marketerId);
      return [
        idx + 1,
        `"${item.branchCode}"`,
        `"${bName}"`,
        `"${mObj?.name || 'Unknown'}"`,
        `"${mObj?.role || 'Relationship Officer Konsumer'}"`,
        `"${item.customerName.replace(/"/g, '""')}"`,
        `"${item.officeUnit}"`,
        item.amount,
        `"${item.product}"`,
        `"${item.month}"`,
        `"${item.status}"`,
        `"${(item.notes || '').replace(/"/g, '""')}"`
      ].join(';');
    });

    const csvContent = '\uFEFF' + [headers.join(';'), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.setAttribute('download', `Pipeline_Dana_bjb_${fileTag}_${dateStamp}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setShowDownloadModal(false);
    showToast(`Berhasil mengunduh ${dataToExport.length} baris data pipeline.`);
  };

  const handleDeleteFromDashboard = (item) => {
    setConfirmModal({
      title: 'Hapus Pipeline Cabang?',
      message: `Anda akan menghapus data pipeline nasabah "${item.customerName}" (${formatRupiahFull(
        item.amount
      )}). Tindakan ini tidak dapat dibatalkan.`,
      confirmText: 'Ya, Hapus Data',
      danger: true,
      onConfirm: () => {
        setPipelines((prev) => prev.filter((p) => p.id !== item.id));
        setConfirmModal(null);
        showToast('Data pipeline cabang berhasil dihapus.', 'info');
      }
    });
  };

  const handleSaveQuickEdit = (e) => {
    e.preventDefault();
    const nominal = parseFormattedNumber(quickEditPipeline.amountFormatted);
    if (!quickEditPipeline.customerName.trim() || nominal <= 0) {
      showToast('Pastikan Nama Nasabah dan Nominal Dana valid.', 'error');
      return;
    }
    setPipelines((prev) =>
      prev.map((p) =>
        p.id === quickEditPipeline.id
          ? {
              ...p,
              customerName: quickEditPipeline.customerName.trim(),
              officeUnit: quickEditPipeline.officeUnit,
              amount: nominal,
              product: quickEditPipeline.product,
              month: quickEditPipeline.month,
              status: quickEditPipeline.status,
              notes: (quickEditPipeline.notes || '').slice(0, 30)
            }
          : p
      )
    );
    setQuickEditPipeline(null);
    showToast('Data pipeline cabang berhasil diperbarui.');
  };

  const maxChartVal = Math.max(
    totalTargetShortfall,
    metrics.pipelineAll,
    metrics.pipelineClosing,
    1
  );

  const maxProductVal = Math.max(...productBreakdown.map((p) => p.total), 1);

  return (
    <div className="space-y-6">
      {/* HEADER DASHBOARD & TOMBOL DOWNLOAD */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0066B3] mb-1">
            <BarChart3 className="w-4 h-4" />
            <span>Executive & Branch Sales Analytics</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#003366]">
            Dashboard Monitoring Pipeline Dana
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {isHeadOffice
              ? 'Konsolidasi Kanwil 1 / Seluruh Kantor Cabang bank bjb'
              : `Kantor Cabang ${currentUser.code} - ${currentUser.name}`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setDownloadMarketerId(scopedMarketers[0]?.id || '');
            setShowDownloadModal(true);
          }}
          className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FDB813] to-amber-400 hover:from-amber-400 hover:to-amber-500 text-[#003366] font-extrabold text-xs sm:text-sm shadow-md transition cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download Data (Excel / CSV)</span>
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-[#0066B3]" />
            Filter Data Monitoring
          </span>
          <button
            type="button"
            onClick={() => {
              if (isHeadOffice) setFilterBranch('ALL');
              setFilterMonth(CURRENT_MONTH_NAME);
              setFilterMarketer('ALL');
              setFilterProduct('ALL');
              setFilterStatus('ALL');
              setSearchCustomer('');
            }}
            className="text-xs font-semibold text-[#0066B3] hover:underline cursor-pointer"
          >
            Reset Filter
          </button>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            isHeadOffice ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
          } gap-3`}
        >
          {isHeadOffice && (
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">
                Kantor Cabang
              </label>
              <select
                value={filterBranch}
                onChange={(e) => setFilterBranch(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-bold text-[#003366]"
              >
                <option value="ALL">All Kantor Cabang</option>
                {BRANCHES.filter((b) => b.code !== '0000').map((b) => (
                  <option key={b.code} value={b.code}>
                    {b.code} - {b.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Bulan</label>
            <select
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800"
            >
              <option value="ALL">All Bulan</option>
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Nama Pemasar</label>
            <select
              value={filterMarketer}
              onChange={(e) => setFilterMarketer(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800"
            >
              <option value="ALL">All Pemasar ({scopedMarketers.length})</option>
              {scopedMarketers.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} {isHeadOffice && filterBranch === 'ALL' ? `(${m.branchCode})` : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Produk Dana</label>
            <select
              value={filterProduct}
              onChange={(e) => setFilterProduct(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800"
            >
              <option value="ALL">All Produk</option>
              {PRODUCTS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              Status Akuisisi
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800"
            >
              <option value="ALL">All Status</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 5 KPI CARDS UTAMA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 border-t-4 border-t-[#003366]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Kekurangan Target
            </span>
            <div className="p-2 rounded-xl bg-blue-50 text-[#003366]">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-[#003366] break-words">
            {formatCompactRupiah(totalTargetShortfall)}
          </div>
          <div className="text-[11px] font-mono text-slate-500 mt-1">
            {formatRupiahFull(totalTargetShortfall)}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 border-t-4 border-t-[#0066B3]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Total Pipeline All
            </span>
            <div className="p-2 rounded-xl bg-sky-50 text-[#0066B3]">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 break-words">
            {formatCompactRupiah(metrics.pipelineAll)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
            <span>{formatRupiahFull(metrics.pipelineAll)}</span>
            <span className="font-bold text-[#0066B3]">{metrics.totalNoa} NOA</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 border-t-4 border-t-emerald-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Pipeline Closing
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-emerald-600 break-words">
            {formatCompactRupiah(metrics.pipelineClosing)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
            <span>{metrics.closingNoa} Nasabah Closing</span>
            <span className="font-bold text-emerald-700">{metrics.closingRatioPct.toFixed(1)}%</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 border-t-4 border-t-[#FDB813]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Sisa Belum Closing
            </span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-amber-600 break-words">
            {formatCompactRupiah(metrics.remainingPipeline)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
            <span>{formatRupiahFull(metrics.remainingPipeline)}</span>
            <span className="font-bold text-amber-700">{metrics.remainingNoa} NOA</span>
          </div>
        </div>

        <div
          className={`rounded-2xl p-4 sm:p-5 shadow-sm border border-t-4 ${
            metrics.gapToTarget >= 0
              ? 'bg-emerald-50/60 border-emerald-200 border-t-emerald-600'
              : 'bg-rose-50/60 border-rose-200 border-t-rose-600'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Gap Target Bulanan
            </span>
            <div
              className={`p-2 rounded-xl ${
                metrics.gapToTarget >= 0
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-rose-100 text-rose-700'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div
            className={`text-lg sm:text-xl font-extrabold break-words ${
              metrics.gapToTarget >= 0 ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {metrics.gapToTarget >= 0 ? '+' : ''}
            {formatCompactRupiah(metrics.gapToTarget)}
          </div>
          <div className="text-[11px] mt-1 flex items-center justify-between">
            <span
              className={
                metrics.gapToTarget >= 0
                  ? 'text-emerald-700 font-semibold'
                  : 'text-rose-700 font-semibold'
              }
            >
              {metrics.gapToTarget >= 0 ? 'Target Tercapai' : 'Masih Kurang'}
            </span>
            <span className="font-extrabold text-slate-700">
              {metrics.achievementPct.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      {/* GRAFIK PERBANDINGAN TARGET VS PIPELINE ALL VS CLOSING & KOMPOSISI PRODUK */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-[#003366] text-base">
              Perbandingan Target, Pipeline All & Closing
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 mb-6">
              Visualisasi pencapaian akuisisi (Closing) terhadap Kekurangan Target & Total Proyeksi
              Pipeline
            </p>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-700">1. Kekurangan Target Bulanan</span>
                  <span className="text-[#003366] font-mono">
                    {formatRupiahFull(totalTargetShortfall)}
                  </span>
                </div>
                <div className="w-full h-5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                  <div
                    className="h-full bg-[#003366] rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (totalTargetShortfall / maxChartVal) * 100)}%`
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-700">2. Total Pipeline All (Closing + Sisa)</span>
                  <span className="text-[#0066B3] font-mono">
                    {formatRupiahFull(metrics.pipelineAll)}
                  </span>
                </div>
                <div className="w-full h-5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                  <div
                    className="h-full bg-[#0066B3] rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (metrics.pipelineAll / maxChartVal) * 100)}%`
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-700">3. Pipeline Closing (Terealisasi)</span>
                  <span className="text-emerald-600 font-mono">
                    {formatRupiahFull(metrics.pipelineClosing)}
                  </span>
                </div>
                <div className="w-full h-5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (metrics.pipelineClosing / maxChartVal) * 100)}%`
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-700">4. Sisa Pipeline Belum Closing</span>
                  <span className="text-amber-600 font-mono">
                    {formatRupiahFull(metrics.remainingPipeline)}
                  </span>
                </div>
                <div className="w-full h-5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                  <div
                    className="h-full bg-[#FDB813] rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (metrics.remainingPipeline / maxChartVal) * 100)}%`
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Rasio Konversi Pipeline ke Closing:</span>
            <span className="font-extrabold text-[#003366]">
              {metrics.closingRatioPct.toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-[#003366] text-base">
              Komposisi Pipeline per Produk Dana
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 mb-6">
              Perbandingan realisasi Closing (Hijau) vs Sisa Pipeline (Emas) pada 5 produk utama
            </p>

            <div className="space-y-4">
              {productBreakdown.map((item) => {
                const closingPct = (item.closing / maxProductVal) * 100;
                const openPct = (item.open / maxProductVal) * 100;
                return (
                  <div key={item.product}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <div className="flex items-center gap-2">
                        <ProductBadge product={item.product} />
                        <span className="text-slate-500">({item.count} NOA)</span>
                      </div>
                      <span className="font-mono font-bold text-slate-800">
                        {formatCompactRupiah(item.total)}
                      </span>
                    </div>
                    <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden flex p-0.5 border border-slate-200">
                      <div
                        style={{ width: `${closingPct}%` }}
                        title={`Closing: ${formatRupiahFull(item.closing)}`}
                        className="h-full bg-emerald-500 rounded-l-full transition-all duration-500"
                      />
                      <div
                        style={{ width: `${openPct}%` }}
                        title={`Pipeline: ${formatRupiahFull(item.open)}`}
                        className="h-full bg-[#FDB813] rounded-r-full transition-all duration-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-4 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
              <span>Closing</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#FDB813] inline-block" />
              <span>Sisa Pipeline</span>
            </div>
          </div>
        </div>
      </div>

      {/* TABEL RINCIAN PIPELINE TERFILTER: MOBILE CARDS (< lg) + DESKTOP TABLE (>= lg) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-extrabold text-[#003366] text-base">
              Rincian Data Pipeline ({filteredPipelines.length} Data)
            </h3>
            <p className="text-xs text-slate-500">
              {isHeadOffice
                ? 'Mode Kantor Pusat: Anda dapat melakukan Edit & Hapus langsung pada data cabang manapun.'
                : 'Menampilkan daftar prospek dan realisasi dana sesuai filter aktif.'}
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama nasabah..."
              value={searchCustomer}
              onChange={(e) => setSearchCustomer(e.target.value)}
              className="w-full min-h-[42px] pl-10 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
            />
          </div>
        </div>

        {/* MOBILE CARD LIST DASHBOARD (< lg) */}
        <div className="lg:hidden divide-y divide-slate-200">
          {filteredPipelines.length === 0 ? (
            <div className="py-10 px-4 text-center text-slate-400 text-sm">
              Tidak ada data pipeline yang cocok dengan kombinasi filter yang dipilih.
            </div>
          ) : (
            filteredPipelines.map((item) => {
              const branchObj = BRANCHES.find((b) => b.code === item.branchCode);
              const marketerObj = marketers.find((m) => m.id === item.marketerId);

              return (
                <div key={item.id} className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-extrabold text-slate-900 text-sm leading-snug">
                        {item.customerName}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {isHeadOffice ? `${item.branchCode} - ${branchObj?.name} • ` : ''}
                        {item.officeUnit}
                      </div>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span className="font-mono font-extrabold text-sm text-[#003366]">
                      {formatRupiahFull(item.amount)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <ProductBadge product={item.product} />
                      <span className="text-[11px] font-semibold text-slate-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {item.month}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      Pemasar: <strong className="text-slate-700">{marketerObj?.name || '-'}</strong>
                    </span>
                    {item.notes && (
                      <span className="italic truncate max-w-[45%]">"{item.notes}"</span>
                    )}
                  </div>

                  {isHeadOffice && (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setQuickEditPipeline({
                            ...item,
                            amountFormatted: formatRupiah(item.amount)
                          })
                        }
                        className="min-h-[42px] rounded-xl bg-blue-50 text-[#003366] text-xs font-bold border border-blue-200 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit Cabang
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteFromDashboard(item)}
                        className="min-h-[42px] rounded-xl bg-rose-50 text-rose-600 text-xs font-bold border border-rose-200 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Hapus
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* DESKTOP TABLE DASHBOARD (>= lg) */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                <th className="py-3.5 px-3 w-10 text-center">No</th>
                {isHeadOffice && <th className="py-3.5 px-3">Kantor Cabang</th>}
                <th className="py-3.5 px-3">Nama Pemasar</th>
                <th className="py-3.5 px-3">Nama Nasabah</th>
                <th className="py-3.5 px-3">Unit / KCP</th>
                <th className="py-3.5 px-3 text-right">Nominal Dana (Rp)</th>
                <th className="py-3.5 px-3">Produk</th>
                <th className="py-3.5 px-3">Bulan</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3">Keterangan</th>
                {isHeadOffice && <th className="py-3.5 px-3 text-center w-32">Aksi Pusat</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filteredPipelines.length === 0 ? (
                <tr>
                  <td colSpan={isHeadOffice ? 11 : 9} className="py-10 text-center text-slate-400">
                    Tidak ada data pipeline yang cocok dengan kombinasi filter yang dipilih.
                  </td>
                </tr>
              ) : (
                filteredPipelines.map((item, idx) => {
                  const branchObj = BRANCHES.find((b) => b.code === item.branchCode);
                  const marketerObj = marketers.find((m) => m.id === item.marketerId);

                  return (
                    <tr key={item.id} className="hover:bg-slate-50 transition">
                      <td className="py-3 px-3 text-center text-xs text-slate-500">{idx + 1}</td>
                      {isHeadOffice && (
                        <td className="py-3 px-3 text-xs font-bold text-[#003366]">
                          {item.branchCode} - {branchObj?.name}
                        </td>
                      )}
                      <td className="py-3 px-3">
                        <div className="text-xs font-semibold text-slate-700">
                          {marketerObj?.name || 'Pemasar Terhapus'}
                        </div>
                        <div className="text-[10px] text-slate-400">{marketerObj?.role || ''}</div>
                      </td>
                      <td className="py-3 px-3 font-bold text-slate-900">{item.customerName}</td>
                      <td className="py-3 px-3 text-xs text-slate-600">{item.officeUnit}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-[#003366]">
                        {formatRupiah(item.amount)}
                      </td>
                      <td className="py-3 px-3">
                        <ProductBadge product={item.product} />
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-700">{item.month}</td>
                      <td className="py-3 px-3">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-500">{item.notes || '-'}</td>

                      {isHeadOffice && (
                        <td className="py-3 px-3">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                setQuickEditPipeline({
                                  ...item,
                                  amountFormatted: formatRupiah(item.amount)
                                })
                              }
                              title="Edit Data Cabang"
                              className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#003366] border border-blue-200 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteFromDashboard(item)}
                              title="Hapus Data Cabang"
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL DOWNLOAD DATA */}
      {showDownloadModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="px-6 py-4 bg-[#003366] text-white flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold">
                <Download className="w-5 h-5 text-[#FDB813]" />
                <span>Download Laporan Pipeline</span>
              </div>
              <button
                type="button"
                onClick={() => setShowDownloadModal(false)}
                className="text-blue-200 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-600">
                Pilih kategori data yang ingin Anda unduh ke format CSV (siap dibuka langsung di
                Microsoft Excel):
              </p>

              <label
                onClick={() => setDownloadMode('ALL')}
                className={`flex items-start gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition ${
                  downloadMode === 'ALL'
                    ? 'border-[#003366] bg-blue-50/60'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="dlMode"
                  checked={downloadMode === 'ALL'}
                  onChange={() => setDownloadMode('ALL')}
                  className="mt-1"
                />
                <div>
                  <div className="text-sm font-bold text-slate-900">All Data Pipeline</div>
                  <div className="text-xs text-slate-500">
                    Unduh seluruh data pipeline{' '}
                    {isHeadOffice
                      ? filterBranch === 'ALL'
                        ? 'semua cabang'
                        : `cabang ${filterBranch}`
                      : `cabang ${currentUser.name}`}
                    .
                  </div>
                </div>
              </label>

              <label
                onClick={() => setDownloadMode('MARKETER')}
                className={`flex items-start gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition ${
                  downloadMode === 'MARKETER'
                    ? 'border-[#003366] bg-blue-50/60'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="dlMode"
                  checked={downloadMode === 'MARKETER'}
                  onChange={() => setDownloadMode('MARKETER')}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="text-sm font-bold text-slate-900">Berdasarkan Nama Pemasar</div>
                  <div className="text-xs text-slate-500 mb-2">
                    Unduh rekap pipeline milik satu marketing tertentu.
                  </div>
                  {downloadMode === 'MARKETER' && (
                    <select
                      value={downloadMarketerId}
                      onChange={(e) => setDownloadMarketerId(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-[#003366]"
                    >
                      {scopedMarketers.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.branchCode})
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </label>

              <label
                onClick={() => setDownloadMode('PRODUCT')}
                className={`flex items-start gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition ${
                  downloadMode === 'PRODUCT'
                    ? 'border-[#003366] bg-blue-50/60'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="dlMode"
                  checked={downloadMode === 'PRODUCT'}
                  onChange={() => setDownloadMode('PRODUCT')}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="text-sm font-bold text-slate-900">Berdasarkan Produk Dana</div>
                  <div className="text-xs text-slate-500 mb-2">
                    Filter unduhan khusus untuk satu jenis produk.
                  </div>
                  {downloadMode === 'PRODUCT' && (
                    <select
                      value={downloadProduct}
                      onChange={(e) => setDownloadProduct(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-[#003366]"
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </label>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDownloadModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleExecuteDownload}
                  className="px-5 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#FDB813]" />
                  Download Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL EDIT CEPAT KANTOR PUSAT */}
      {quickEditPipeline && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="px-6 py-4 bg-[#003366] text-white flex items-center justify-between">
              <span className="font-bold text-sm">
                Edit Data Pipeline Cabang (Otoritas Kantor Pusat)
              </span>
              <button
                type="button"
                onClick={() => setQuickEditPipeline(null)}
                className="text-blue-200 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveQuickEdit} className="p-6 space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Nama Nasabah</label>
                <input
                  type="text"
                  value={quickEditPipeline.customerName}
                  onChange={(e) =>
                    setQuickEditPipeline({ ...quickEditPipeline, customerName: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Nominal Dana (Rp)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={quickEditPipeline.amountFormatted}
                    onChange={(e) => {
                      const n = parseFormattedNumber(e.target.value);
                      setQuickEditPipeline({
                        ...quickEditPipeline,
                        amountFormatted: n > 0 ? formatRupiah(n) : ''
                      });
                    }}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl font-mono font-bold text-right"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Produk</label>
                  <select
                    value={quickEditPipeline.product}
                    onChange={(e) =>
                      setQuickEditPipeline({ ...quickEditPipeline, product: e.target.value })
                    }
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl font-semibold"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Bulan</label>
                  <select
                    value={quickEditPipeline.month}
                    onChange={(e) =>
                      setQuickEditPipeline({ ...quickEditPipeline, month: e.target.value })
                    }
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl font-semibold"
                  >
                    {MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Status</label>
                  <select
                    value={quickEditPipeline.status}
                    onChange={(e) =>
                      setQuickEditPipeline({ ...quickEditPipeline, status: e.target.value })
                    }
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl font-bold"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Keterangan ({(quickEditPipeline.notes || '').length}/30)
                </label>
                <input
                  type="text"
                  maxLength={30}
                  value={quickEditPipeline.notes || ''}
                  onChange={(e) =>
                    setQuickEditPipeline({
                      ...quickEditPipeline,
                      notes: e.target.value.slice(0, 30)
                    })
                  }
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setQuickEditPipeline(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#003366] text-white font-bold text-xs cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// KOMPONEN BADGE & UI PENDUKUNG
// ============================================================================
function ProductBadge({ product }) {
  const styles = {
    Tabungan: 'bg-sky-100 text-sky-800 border-sky-200',
    Gebyar: 'bg-amber-100 text-amber-950 border-amber-300',
    Boom: 'bg-purple-100 text-purple-800 border-purple-200',
    Deposito: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    Giro: 'bg-teal-100 text-teal-800 border-teal-200'
  };
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${
        styles[product] || 'bg-slate-100 text-slate-700 border-slate-200'
      }`}
    >
      {product}
    </span>
  );
}

function StatusBadge({ status }) {
  const isClosing = status === 'Closing';
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
        isClosing
          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
          : 'bg-amber-100 text-amber-900 border border-amber-200'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${isClosing ? 'bg-emerald-600' : 'bg-amber-500'}`}
      />
      {status}
    </span>
  );
}

function ToastBanner({ toast, onClose }) {
  const colors = {
    success: 'bg-emerald-700 border-emerald-500 text-white',
    error: 'bg-rose-700 border-rose-500 text-white',
    info: 'bg-[#003366] border-blue-400 text-white'
  };
  return (
    <div className="fixed bottom-20 md:bottom-5 right-4 left-4 md:left-auto md:right-5 z-50 md:max-w-sm pointer-events-none">
      <div
        className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl shadow-xl border ${
          colors[toast.type] || colors.info
        }`}
      >
        <span className="text-xs sm:text-sm font-semibold">{toast.message}</span>
        <button onClick={onClose} className="text-white/80 hover:text-white cursor-pointer">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ConfirmationDialog({ modal, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200">
        <h3 className="text-lg font-extrabold text-slate-900">{modal.title}</h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{modal.message}</p>
        <div className="flex items-center justify-end gap-2.5 mt-6">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={modal.onConfirm}
            className={`px-4 py-2.5 rounded-xl text-white text-xs font-bold cursor-pointer ${
              modal.danger ? 'bg-rose-600 hover:bg-rose-700' : 'bg-[#003366] hover:bg-[#002244]'
            }`}
          >
            {modal.confirmText || 'Konfirmasi'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <MainApp />
    </AppErrorBoundary>
  );
}
