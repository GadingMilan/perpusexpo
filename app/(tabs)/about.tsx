import { View, Text, ScrollView, StyleSheet, Pressable, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AboutScreen() {
  const openWebsite = () => {
    Linking.openURL('https://perpustakaan-sekolah.example.com');
  };

  const openEmail = () => {
    Linking.openURL('mailto:perpustakaan@sekolah.com');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.heroSection}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.appIcon}>📚</Text>
        <Text style={styles.appName}>Perpustakaan Digital</Text>
        <Text style={styles.appVersion}>Versi 1.0.0</Text>
        <Text style={styles.appTagline}>
          Membaca adalah jendela dunia
        </Text>
      </LinearGradient>

      {/* Description Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>
        <Text style={styles.descriptionText}>
          Aplikasi Perpustakaan Digital adalah solusi modern untuk mengelola 
          koleksi buku dan sistem peminjaman perpustakaan sekolah. Dengan 
          antarmuka yang user-friendly, siswa dapat dengan mudah mencari, 
          meminjam, dan mengelola bacaan mereka.
        </Text>
      </View>

      {/* Features Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Fitur Utama ✨</Text>
        
        <View style={styles.featureCard}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureEmoji}>🔍</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Pencarian Cerdas</Text>
            <Text style={styles.featureDesc}>
              Temukan buku favorit dengan cepat menggunakan fitur pencarian dan filter kategori
            </Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureEmoji}>📖</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Katalog Lengkap</Text>
            <Text style={styles.featureDesc}>
              Jelajahi ratusan buku dari berbagai kategori dan genre
            </Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureEmoji}>📱</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Peminjaman Digital</Text>
            <Text style={styles.featureDesc}>
              Pinjam buku secara digital dan kelola peminjaman dari smartphone
            </Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureEmoji}>📊</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Riwayat & Statistik</Text>
            <Text style={styles.featureDesc}>
              Pantau riwayat bacaan dan pencapaian membaca Anda
            </Text>
          </View>
        </View>
      </View>

      {/* Statistics Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Statistik Perpustakaan 📊</Text>
        
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>120+</Text>
            <Text style={styles.statLabel}>Total Buku</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>Anggota Aktif</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>1,200+</Text>
            <Text style={styles.statLabel}>Buku Dipinjam</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>Kategori</Text>
          </View>
        </View>
      </View>

      {/* Developer Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tim Pengembang 👥</Text>
        
        <View style={styles.developerCard}>
          <Text style={styles.developerRole}>Developed by</Text>
          <Text style={styles.developerName}>Siswa XI RPL</Text>
          <Text style={styles.developerSchool}>SMK Pembangunan Nasional</Text>
          <Text style={styles.developerYear}>© 2025</Text>
        </View>
      </View>

      {/* Contact Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Hubungi Kami 📞</Text>
        
        <Pressable style={styles.contactItem} onPress={openEmail}>
          <Text style={styles.contactIcon}>✉️</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Email</Text>
            <Text style={styles.contactValue}>perpustakaan@sekolah.com</Text>
          </View>
        </Pressable>

        <Pressable style={styles.contactItem}>
          <Text style={styles.contactIcon}>📱</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Telepon</Text>
            <Text style={styles.contactValue}>+62 812-3456-7890</Text>
          </View>
        </Pressable>

        <Pressable style={styles.contactItem}>
          <Text style={styles.contactIcon}>📍</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Lokasi</Text>
            <Text style={styles.contactValue}>Jl. Pendidikan No. 123, Jakarta</Text>
          </View>
        </Pressable>

        <Pressable style={styles.contactItem} onPress={openWebsite}>
          <Text style={styles.contactIcon}>🌐</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactLabel}>Website</Text>
            <Text style={styles.contactValue}>perpustakaan-sekolah.example.com</Text>
          </View>
        </Pressable>
      </View>

      {/* Legal Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informasi Legal ⚖️</Text>
        
        <Pressable style={styles.legalItem}>
          <Text style={styles.legalText}>Syarat & Ketentuan</Text>
          <Text style={styles.legalArrow}>›</Text>
        </Pressable>

        <Pressable style={styles.legalItem}>
          <Text style={styles.legalText}>Kebijakan Privasi</Text>
          <Text style={styles.legalArrow}>›</Text>
        </Pressable>

        <Pressable style={styles.legalItem}>
          <Text style={styles.legalText}>Lisensi Open Source</Text>
          <Text style={styles.legalArrow}>›</Text>
        </Pressable>
      </View>

      {/* Tech Stack */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Teknologi Yang Digunakan 🛠️</Text>
        
        <View style={styles.techContainer}>
          <View style={styles.techBadge}>
            <Text style={styles.techText}>React Native</Text>
          </View>
          <View style={styles.techBadge}>
            <Text style={styles.techText}>Expo</Text>
          </View>
          <View style={styles.techBadge}>
            <Text style={styles.techText}>TypeScript</Text>
          </View>
          <View style={styles.techBadge}>
            <Text style={styles.techText}>Expo Router</Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Dibuat dengan ❤️ untuk pendidikan
        </Text>
        <Text style={styles.footerCopyright}>
          © 2025 Perpustakaan Digital. All rights reserved.
        </Text>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  heroSection: {
    padding: 40,
    paddingTop: 80,
    paddingBottom: 50,
    alignItems: 'center',
  },
  appIcon: {
    fontSize: 70,
    marginBottom: 15,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  appVersion: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 10,
  },
  appTagline: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  descriptionText: {
    fontSize: 15,
    color: '#666',
    lineHeight: 24,
    textAlign: 'justify',
  },
  featureCard: {
    backgroundColor: 'white',
    flexDirection: 'row',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featureEmoji: {
    fontSize: 24,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  featureDesc: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statBox: {
    backgroundColor: 'white',
    width: '48%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
  },
  developerCard: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  developerRole: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  developerName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  developerSchool: {
    fontSize: 15,
    color: '#666',
    marginBottom: 10,
  },
  developerYear: {
    fontSize: 13,
    color: '#999',
  },
  contactItem: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  contactIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 3,
  },
  contactValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  legalItem: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  legalText: {
    fontSize: 14,
    color: '#333',
  },
  legalArrow: {
    fontSize: 24,
    color: '#ccc',
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  techBadge: {
    backgroundColor: '#667eea',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  techText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  footerCopyright: {
    fontSize: 12,
    color: '#999',
  },
});