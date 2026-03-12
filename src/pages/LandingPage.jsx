import { Link } from 'react-router-dom';

function LandingPage() {
  return (
  <div style={{ fontFamily: 'Inter, sans-serif', backgroundColor: '#F0F4F8', color: '#333333' }}>

      {/* HERO SECTION */}
      <div style={{ 
        background: 'linear-gradient(135deg, #1E3A5F 0%, #5A769C 100%)',
        color: 'white',
        padding: '80px 20px',
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
        }}>
          {/* LOGO - Periksa apakah file gambar ada di folder /public dengan nama yang benar */}
          <div style={{
            marginBottom: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '15px'
          }}>
            {/* PASTIKAN NAMA FILE GAMBAR DI SINI SESUAI DENGAN YANG ADA DI FOLDER /public ANDA */}
            <img 
              src="/logo-pospen.jpeg" 
              alt="Logo Pesantren" 
              style={{ width: '60px', height: '60px' }}
            />
            <div>
              <span style={{ fontSize: '14px', opacity: 0.9, color: 'white' }}>PONDOK PESANTREN</span>
              <h3 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, color: 'white' }}>MADINAH EL-QUDS</h3>
            </div>
          </div>

          {/* KONTEN RATA KIRI */}
          <div style={{ maxWidth: '700px' }}>
            <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '10px', color: 'white', textAlign: 'left' }}>
              Penerimaan Murid Baru
            </h1>
            <h2 style={{ fontSize: '24px', marginBottom: '10px', color: 'white', opacity: 0.95, textAlign: 'left' }}>
              Pondok Pesantren Madinah El-Quds
            </h2>
            <p style={{ fontSize: '18px', marginBottom: '30px', color: 'white', opacity: 0.9, textAlign: 'left' }}>
              Tahun Ajaran 2026/2027
            </p>
            <p style={{ fontSize: '20px', marginBottom: '30px', color: 'white', opacity: 0.95, textAlign: 'left', maxWidth: '700px' }}>
              "Membentuk Generasi Qur'ani yang Berakhlakul Karimah"
            </p>
            <p style={{ textAlign: 'left', maxWidth: '700px', marginBottom: '40px', color: 'white', opacity: 0.9, lineHeight: '1.6', fontWeight: 'normal' }}>
              Bergabunglah dengan santri-santri terbaik dalam menuntut ilmu agama dan umum. Kami membuka pendaftaran untuk jenjang SMP dan SMA tahun ajaran 2026/2027.
            </p>
            <Link to="/login">
  <button style={{
    backgroundColor: '#48865D',
    color: 'white',
    padding: '15px 40px',
    borderRadius: '50px',
    fontSize: '18px',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer'
  }}>
    Daftar Sekarang →
  </button>
</Link>
          </div>
        </div>
      </div>

      {/* KEUNGGULAN KAMI - VERSI CARD DENGAN EMOJI */}
      <div style={{
        padding: '60px 20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h2 style={{
          fontSize: '36px',
          fontWeight: 'bold',
          marginBottom: '20px',
          textAlign: 'center',
          color: '#1E3A5F'
        }}>
          Keunggulan Kami
        </h2>
        <p style={{
          fontSize: '18px',
          color: '#666',
          textAlign: 'center',
          marginBottom: '40px',
          maxWidth: '800px',
          margin: '0 auto 40px'
        }}>
          Kenapa Memilih Madinah El-Quds? Bergabunglah dengan ribuan alumni sukses
          yang telah merasakan pendidikan berkualitas di pesantren kami
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '30px'
        }}>
          {/* Card 1 - Kurikulum Terpadu */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            borderTop: '4px solid #48865D'
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '15px',
              textAlign: 'center',
              color: '#3B82F6' // Warna biru
            }}>
              📚
            </div>
            <h3 style={{
              color: '#333',
              marginBottom: '10px',
              fontSize: '20px',
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Kurikulum Terpadu</h3>
            <p style={{
              color: '#666',
              lineHeight: '1.6',
              textAlign: 'left',
              margin: 0
            }}>Perpaduan kurikulum pesantren dan nasional yang seimbang antara ilmu agama dan umum.</p>
          </div>

          {/* Card 2 - Pengajar Berkualitas */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            borderTop: '4px solid #48865D'
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '15px',
              textAlign: 'center',
              color: '#F97316' // Warna orange
            }}>
              👨‍🏫
            </div>
            <h3 style={{
              color: '#333',
              marginBottom: '10px',
              fontSize: '20px',
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Pengajar Berkualitas</h3>
            <p style={{
              color: '#666',
              lineHeight: '1.6',
              textAlign: 'left',
              margin: 0
            }}>Tenaga pengajar yang berpengalaman dan berdedikasi tinggi dalam membimbing santri.</p>
          </div>

          {/* Card 3 - Prestasi Gemilang */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            borderTop: '4px solid #48865D'
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '15px',
              textAlign: 'center',
              color: '#EAB308' // Warna kuning
            }}>
              🏆
            </div>
            <h3 style={{
              color: '#333',
              marginBottom: '10px',
              fontSize: '20px',
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Prestasi Gemilang</h3>
            <p style={{
              color: '#666',
              lineHeight: '1.6',
              textAlign: 'left',
              margin: 0
            }}>Santri berprestasi di berbagai kompetisi akademik dan non-akademik tingkat regional dan nasional.</p>
          </div>

          {/* Card 4 - Fasilitas Lengkap */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            borderTop: '4px solid #48865D'
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '15px',
              textAlign: 'center',
              color: '#22C55E' // Warna hijau
            }}>
              🏢
            </div>
            <h3 style={{
              color: '#333',
              marginBottom: '10px',
              fontSize: '20px',
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Fasilitas Lengkap</h3>
            <p style={{
              color: '#666',
              lineHeight: '1.6',
              textAlign: 'left',
              margin: 0
            }}>Asrama nyaman, masjid megah, laboratorium modern, dan perpustakaan lengkap.</p>
          </div>

          {/* Card 5 - Pembinaan Akhlak */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            borderTop: '4px solid #48865D'
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '15px',
              textAlign: 'center',
              color: '#4ADE80' // Warna hijau muda
            }}>
              💚
            </div>
            <h3 style={{
              color: '#333',
              marginBottom: '10px',
              fontSize: '20px',
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Pembinaan Akhlak</h3>
            <p style={{
              color: '#666',
              lineHeight: '1.6',
              textAlign: 'left',
              margin: 0
            }}>Program pembinaan karakter dan akhlakul karimah secara intensif dan berkelanjutan.</p>
          </div>

          {/* Card 6 - Wawasan Global */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            borderTop: '4px solid #48865D'
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '15px',
              textAlign: 'center',
              color: '#60A5FA' // Warna biru muda
            }}>
              🌏
            </div>
            <h3 style={{
              color: '#333',
              marginBottom: '10px',
              fontSize: '20px',
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Wawasan Global</h3>
            <p style={{
              color: '#666',
              lineHeight: '1.6',
              textAlign: 'left',
              margin: 0
            }}>Mempersiapkan santri dengan kemampuan bahasa Arab dan Inggris untuk persaingan global.</p>
          </div>
        </div>

        {/* STATS - Angka 1000+ */}
        <div style={{
          backgroundColor: '#E3F6EA',
          borderRadius: '16px',
          padding: '40px',
          textAlign: 'center',
          border: '1px solid #9CC5AA',
          maxWidth: '400px',
          margin: '50px auto 0'
        }}>
          <span style={{ fontSize: '52px', fontWeight: 'bold', color: '#48865D' }}>1000+</span>
          <p style={{ fontSize: '18px', marginTop: '10px', color: '#333', fontWeight: '500' }}>santri telah mempercayai kami</p>
        </div>
      </div>
            {/* PERSYARATAN */}
      <div style={{ 
        padding: '60px 20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          backgroundColor: '#E3F6EA',
          borderRadius: '20px',
          padding: '40px'
        }}>
          <h2 style={{ 
            fontSize: '36px', 
            fontWeight: 'bold',
            marginBottom: '20px',
            textAlign: 'center',
            color: '#1E3A5F'
          }}>
            Persyaratan
          </h2>
          <p style={{ 
            fontSize: '18px',
            color: '#666',
            textAlign: 'center',
            marginBottom: '40px',
            maxWidth: '800px',
            margin: '0 auto 40px'
          }}>
            Syarat Pendaftaran. Persiapkan dokumen-dokumen berikut sebelum melakukan pendaftaran.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px'
          }}>
            {/* SMP */}
            <div style={{
              backgroundColor: '#FFE8D3',
              borderRadius: '12px',
              padding: '25px',
              border: '1px solid #FFCE9F'
            }}>
              <h3 style={{ color: '#FEA756', fontSize: '24px', marginBottom: '15px' }}>Jenjang SMP/MTs</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '10px', color: '#333' }}>• Ijazah/SKHUN SD/MI (fotokopi yang telah dilegalisir)</li>
                <li style={{ marginBottom: '10px', color: '#333' }}>• Pas foto berwarna ukuran 3×4 (5 lembar)</li>
                <li style={{ marginBottom: '10px', color: '#333' }}>• Fotokopi Kartu Keluarga (KK)</li>
                <li style={{ marginBottom: '10px', color: '#333' }}>• Fotokopi Akta Kelahiran</li>
                <li style={{ marginBottom: '10px', color: '#333' }}>• Surat keterangan sehat dari dokter</li>
              </ul>
              <div style={{
                backgroundColor: '#EAD3DD',
                color: '#D90368',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '500',
                display: 'inline-block',
                marginTop: '15px'
              }}>
                Usia maksimal 15 tahun pada saat pendaftaran
              </div>
            </div>

            {/* SMA */}
            <div style={{
              backgroundColor: '#FFE8D3',
              borderRadius: '12px',
              padding: '25px',
              border: '1px solid #FFCE9F'
            }}>
              <h3 style={{ color: '#FEA756', fontSize: '24px', marginBottom: '15px' }}>Jenjang SMA/MA</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '10px', color: '#333' }}>• Ijazah/SKHUN SMP/MTs (fotokopi yang telah dilegalisir)</li>
                <li style={{ marginBottom: '10px', color: '#333' }}>• Pas foto berwarna ukuran 3×4 (5 lembar)</li>
                <li style={{ marginBottom: '10px', color: '#333' }}>• Fotokopi Kartu Keluarga (KK)</li>
                <li style={{ marginBottom: '10px', color: '#333' }}>• Fotokopi Akta Kelahiran</li>
                <li style={{ marginBottom: '10px', color: '#333' }}>• Surat keterangan sehat dari dokter</li>
              </ul>
              <div style={{
                backgroundColor: '#EAD3DD',
                color: '#D90368',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '500',
                display: 'inline-block',
                marginTop: '15px'
              }}>
                Usia maksimal 18 tahun pada saat pendaftaran
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TIMELINE */}
      <div style={{ 
        padding: '60px 20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h2 style={{ 
          fontSize: '36px', 
          fontWeight: 'bold',
          marginBottom: '20px',
          textAlign: 'center',
          color: '#1E3A5F'
        }}>
          Timeline
        </h2>
        <p style={{ 
          fontSize: '18px',
          color: '#666',
          textAlign: 'center',
          marginBottom: '40px',
          maxWidth: '800px',
          margin: '0 auto 40px'
        }}>
          Jadwal Pendaftaran. Pilih gelombang pendaftaran yang sesuai dengan jadwal Anda. 
          Daftar lebih awal untuk benefit lebih banyak!
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '25px',
            borderLeft: '4px solid #FEA756',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            <div style={{ color: '#FEA756', fontSize: '20px', marginBottom: '5px' }}>📅 Pendaftaran</div>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>1 Jan - 28 Feb 2026</div>
          </div>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '25px',
            borderLeft: '4px solid #FEA756',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            <div style={{ color: '#FEA756', fontSize: '20px', marginBottom: '5px' }}>📝 Tes Masuk</div>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>5 Maret 2026</div>
          </div>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '25px',
            borderLeft: '4px solid #FEA756',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            <div style={{ color: '#FEA756', fontSize: '20px', marginBottom: '5px' }}>📢 Pengumuman</div>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>10 Maret 2026</div>
          </div>
        </div>
      </div>

      {/* ALUR PENDAFTARAN */}
      <div style={{ 
        padding: '60px 20px',
        maxWidth: '1200px',
        margin: '0 auto',
        backgroundColor: '#F0F4F8'
      }}>
        <h2 style={{ 
          fontSize: '36px', 
          fontWeight: 'bold',
          marginBottom: '20px',
          textAlign: 'center',
          color: '#1E3A5F'
        }}>
          Alur Pendaftaran
        </h2>
        <p style={{ 
          fontSize: '18px',
          color: '#666',
          textAlign: 'center',
          marginBottom: '40px',
          maxWidth: '800px',
          margin: '0 auto 40px'
        }}>
          Berikut adalah langkah-langkah yang harus diikuti sebelum bergabung menjadi bagian 
          dari Pondok Pesantren Madinah El-Quds
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '25px'
        }}>
          {/* Step 1 */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '25px',
            position: 'relative',
            borderBottom: '3px solid #78B98E'
          }}>
            <div style={{
              backgroundColor: '#48865D',
              color: 'white',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>1</div>
            <h3 style={{ marginBottom: '10px', fontSize: '18px', color: '#333' }}>Buat Akun Pendaftaran</h3>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>Isi formulir pendaftaran online melalui website resmi kami dengan lengkap dan benar.</p>
          </div>

          {/* Step 2 */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '25px',
            position: 'relative',
            borderBottom: '3px solid #78B98E'
          }}>
            <div style={{
              backgroundColor: '#48865D',
              color: 'white',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>2</div>
            <h3 style={{ marginBottom: '10px', fontSize: '18px', color: '#333' }}>Isi Formulir dan Upload Berkas</h3>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>Upload dokumen persyaratan dan tunggu proses verifikasi dari panitia pendaftaran.</p>
          </div>

          {/* Step 3 */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '25px',
            position: 'relative',
            borderBottom: '3px solid #78B98E'
          }}>
            <div style={{
              backgroundColor: '#48865D',
              color: 'white',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>3</div>
            <h3 style={{ marginBottom: '10px', fontSize: '18px', color: '#333' }}>Pembayaran</h3>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>Lakukan pembayaran dengan transfer bank atau pembayaran lain yang tersedia.</p>
          </div>

          {/* Step 4 */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '25px',
            position: 'relative',
            borderBottom: '3px solid #78B98E'
          }}>
            <div style={{
              backgroundColor: '#48865D',
              color: 'white',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>4</div>
            <h3 style={{ marginBottom: '10px', fontSize: '18px', color: '#333' }}>Tes Masuk</h3>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>Ikuti tes masuk sesuai jadwal. Tes meliputi akademik, baca Al-Quran, dan wawancara.</p>
          </div>

          {/* Step 5 */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '25px',
            position: 'relative',
            borderBottom: '3px solid #78B98E'
          }}>
            <div style={{
              backgroundColor: '#48865D',
              color: 'white',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>5</div>
            <h3 style={{ marginBottom: '10px', fontSize: '18px', color: '#333' }}>Pengumuman</h3>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>Cek pengumuman melalui website atau nomor pendaftaran yang telah diberikan.</p>
          </div>

          {/* Step 6 */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '25px',
            position: 'relative',
            borderBottom: '3px solid #78B98E'
          }}>
            <div style={{
              backgroundColor: '#48865D',
              color: 'white',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>6</div>
            <h3 style={{ marginBottom: '10px', fontSize: '18px', color: '#333' }}>Daftar Ulang</h3>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>Calon santri yang diterima melakukan daftar ulang dan melengkapi administrasi.</p>
          </div>
        </div>
      </div>

      {/* CTA SECTION */}
      <div style={{ 
        padding: '60px 20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          backgroundColor: '#E3F6EA',
          borderRadius: '20px',
          padding: '60px',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '36px', marginBottom: '20px', color: '#333' }}>Siap Memulai Perjalanan Anda?</h2>
          <p style={{ fontSize: '18px', marginBottom: '30px', color: '#666' }}>
            Jangan lewatkan kesempatan untuk bergabung dengan kami di tahun ajaran 2026/2027
          </p>
          <button style={{
            backgroundColor: '#48865D',
            color: 'white',
            padding: '15px 50px',
            borderRadius: '50px',
            fontSize: '20px',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer'
          }}>
            Mulai Pendaftaran
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{
        backgroundColor: '#1E3A5F',
        color: 'white',
        padding: '60px 20px 20px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          <div>
            <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '20px' }}>MADINAH EL-QUDS</h3>
            <p style={{ color: '#C5D4E6', marginBottom: '10px' }}>Jl. Pendidikan No. 123, Kota Santri, Indonesia</p>
            <p style={{ color: '#C5D4E6', marginBottom: '10px' }}>(021) 1234-5678</p>
            <p style={{ color: '#C5D4E6' }}>info@alhikmah.sch.id</p>
          </div>
          <div>
            <h3 style={{ color: 'white', marginBottom: '20px' }}>Hubungi Kami</h3>
            <p style={{ color: '#C5D4E6', marginBottom: '10px' }}>📧 Jl. Pendidikan No. 123, Kota Santri</p>
            <p style={{ color: '#C5D4E6', marginBottom: '10px' }}>📞 (021) 1234-5678</p>
            <p style={{ color: '#C5D4E6' }}>📨 info@alhikmah.sch.id</p>
          </div>
          <div>
            <h3 style={{ color: 'white', marginBottom: '20px' }}>Jam Layanan</h3>
            <p style={{ color: '#C5D4E6', marginBottom: '5px' }}>Senin - Jumat</p>
            <p style={{ color: 'white', marginBottom: '10px' }}>07:00 - 16:00</p>
            <p style={{ color: '#C5D4E6', marginBottom: '5px' }}>Sabtu</p>
            <p style={{ color: 'white', marginBottom: '10px' }}>07:00 - 14:00</p>
            <p style={{ color: '#C5D4E6', marginBottom: '5px' }}>Minggu</p>
            <p style={{ color: 'white' }}>Tutup</p>
          </div>
        </div>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center',
          paddingTop: '20px',
          borderTop: '1px solid #5A769C',
          color: '#C5D4E6'
        }}>
          <p>© 2026 Pondok Pesantren Madinah El-Quds. Semua Hak Dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}


export default LandingPage;