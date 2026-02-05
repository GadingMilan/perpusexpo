import { View, Text, ScrollView, StyleSheet, Pressable, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfileScreen() {
  const handleEditProfile = () => {
    Alert.alert('Edit Profil', 'Fitur edit profil akan segera hadir!');
  };

  const handleExtendBorrow = (bookTitle: string) => {
    Alert.alert(
      'Perpanjang Peminjaman',
      `Apakah Anda ingin memperpanjang peminjaman "${bookTitle}"?`,
      [
        { text: 'Batal', style: 'cancel' },
        { 
          text: 'Ya, Perpanjang',
          onPress: () => Alert.alert('Berhasil!', 'Peminjaman telah diperpanjang 7 hari.')
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header dengan Gradient */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.profileHeader}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>Aktif</Text>
          </View>
        </View>

        {/* User Info */}
        <Text style={styles.userName}>Siswa Perpustakaan</Text>
        <Text style={styles.userClass}>XI RPL - Rekayasa Perangkat Lunak</Text>
        <Text style={styles.userID}>NIS: 2024001234</Text>

        {/* Edit Button */}
        <Pressable style={styles.editButton} onPress={handleEditProfile}>
          <Text style={styles.editButtonText}>✏️ Edit Profil</Text>
        </Pressable>
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📚</Text>
          <Text style={styles.statNumber}>2</Text>
          <Text style={styles.statLabel}>Dipinjam</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📖</Text>
          <Text style={styles.statNumber}>15</Text>
          <Text style={styles.statLabel}>Total Dibaca</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>⭐</Text>
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Favorit</Text>
        </View>
      </View>

      {/* Currently Borrowed Books */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Sedang Dipinjam</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>2</Text>
          </View>
        </View>

        {/* Borrowed Book Card 1 */}
        <View style={styles.borrowedCard}>
          <View style={styles.borrowedBookCover}>
            <Text style={styles.borrowedBookEmoji}>📖</Text>
          </View>
          
          <View style={styles.borrowedBookInfo}>
            <Text style={styles.borrowedBookTitle}>Laskar Pelangi</Text>
            <Text style={styles.borrowedBookAuthor}>Andrea Hirata</Text>
            
            <View style={styles.borrowedBookMeta}>
              <View style={styles.borrowedMetaItem}>
                <Text style={styles.metaIcon}>📅</Text>
                <Text style={styles.metaText}>Dipinjam: 20 Jan 2025</Text>
              </View>
              <View style={styles.borrowedMetaItem}>
                <Text style={styles.metaIcon}>⏰</Text>
                <Text style={[styles.metaText, { color: '#FF9800' }]}>5 hari lagi</Text>
              </View>
            </View>

            <Pressable 
              style={styles.extendButton}
              onPress={() => handleExtendBorrow('Laskar Pelangi')}
            >
              <Text style={styles.extendButtonText}>🔄 Perpanjang</Text>
            </Pressable>
          </View>
        </View>

        {/* Borrowed Book Card 2 */}
        <View style={styles.borrowedCard}>
          <View style={styles.borrowedBookCover}>
            <Text style={styles.borrowedBookEmoji}>📖</Text>
          </View>
          
          <View style={styles.borrowedBookInfo}>
            <Text style={styles.borrowedBookTitle}>Bumi</Text>
            <Text style={styles.borrowedBookAuthor}>Tere Liye</Text>
            
            <View style={styles.borrowedBookMeta}>
              <View style={styles.borrowedMetaItem}>
                <Text style={styles.metaIcon}>📅</Text>
                <Text style={styles.metaText}>Dipinjam: 22 Jan 2025</Text>
              </View>
              <View style={styles.borrowedMetaItem}>
                <Text style={styles.metaIcon}>⏰</Text>
                <Text style={[styles.metaText, { color: '#FF5252' }]}>3 hari lagi</Text>
              </View>
            </View>

            <Pressable 
              style={styles.extendButton}
              onPress={() => handleExtendBorrow('Bumi')}
            >
              <Text style={styles.extendButtonText}>🔄 Perpanjang</Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Reading History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Riwayat Bacaan</Text>
        
        <View style={styles.historyItem}>
          <Text style={styles.historyIcon}>✅</Text>
          <View style={styles.historyInfo}>
            <Text style={styles.historyTitle}>Negeri 5 Menara</Text>
            <Text style={styles.historyDate}>Selesai: 15 Jan 2025</Text>
          </View>
        </View>

        <View style={styles.historyItem}>
          <Text style={styles.historyIcon}>✅</Text>
          <View style={styles.historyInfo}>
            <Text style={styles.historyTitle}>Perahu Kertas</Text>
            <Text style={styles.historyDate}>Selesai: 10 Jan 2025</Text>
          </View>
        </View>

        <View style={styles.historyItem}>
          <Text style={styles.historyIcon}>✅</Text>
          <View style={styles.historyInfo}>
            <Text style={styles.historyTitle}>Ronggeng Dukuh Paruk</Text>
            <Text style={styles.historyDate}>Selesai: 5 Jan 2025</Text>
          </View>
        </View>

        <Pressable style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>Lihat Semua Riwayat ›</Text>
        </Pressable>
      </View>

      {/* Achievement Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pencapaian 🏆</Text>
        
        <View style={styles.achievementContainer}>
          <View style={styles.achievementCard}>
            <Text style={styles.achievementEmoji}>📚</Text>
            <Text style={styles.achievementName}>Pembaca Aktif</Text>
            <Text style={styles.achievementDesc}>15 buku dibaca</Text>
          </View>

          <View style={styles.achievementCard}>
            <Text style={styles.achievementEmoji}>⭐</Text>
            <Text style={styles.achievementName}>Book Lover</Text>
            <Text style={styles.achievementDesc}>5 favorit</Text>
          </View>

          <View style={[styles.achievementCard, styles.achievementCardLocked]}>
            <Text style={styles.achievementEmoji}>🔒</Text>
            <Text style={styles.achievementName}>Master Reader</Text>
            <Text style={styles.achievementDesc}>Baca 50 buku</Text>
          </View>
        </View>
      </View>

      {/* Account Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pengaturan Akun</Text>
        
        <Pressable style={styles.settingItem}>
          <Text style={styles.settingIcon}>🔔</Text>
          <Text style={styles.settingText}>Notifikasi</Text>
          <Text style={styles.settingArrow}>›</Text>
        </Pressable>

        <Pressable style={styles.settingItem}>
          <Text style={styles.settingIcon}>🔒</Text>
          <Text style={styles.settingText}>Privacy & Keamanan</Text>
          <Text style={styles.settingArrow}>›</Text>
        </Pressable>

        <Pressable style={styles.settingItem}>
          <Text style={styles.settingIcon}>❓</Text>
          <Text style={styles.settingText}>Bantuan</Text>
          <Text style={styles.settingArrow}>›</Text>
        </Pressable>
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
  profileHeader: {
    padding: 30,
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  avatarText: {
    fontSize: 50,
  },
  statusBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'white',
  },
  statusText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  userClass: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 3,
  },
  userID: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 15,
  },
  editButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  editButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    marginTop: -30,
  },
  statCard: {
    backgroundColor: 'white',
    flex: 1,
    marginHorizontal: 5,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  section: {
    padding: 20,
    paddingTop: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  badge: {
    backgroundColor: '#667eea',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginLeft: 10,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  borrowedCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  borrowedBookCover: {
    width: 70,
    height: 100,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  borrowedBookEmoji: {
    fontSize: 30,
  },
  borrowedBookInfo: {
    flex: 1,
  },
  borrowedBookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  borrowedBookAuthor: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
  },
  borrowedBookMeta: {
    marginBottom: 10,
  },
  borrowedMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  metaIcon: {
    fontSize: 12,
    marginRight: 5,
  },
  metaText: {
    fontSize: 12,
    color: '#666',
  },
  extendButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  extendButtonText: {
    color: '#667eea',
    fontSize: 13,
    fontWeight: '600',
  },
  historyItem: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  historyIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  historyInfo: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  historyDate: {
    fontSize: 12,
    color: '#666',
  },
  viewAllButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  viewAllText: {
    color: '#667eea',
    fontSize: 14,
    fontWeight: '600',
  },
  achievementContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  achievementCard: {
    backgroundColor: 'white',
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  achievementCardLocked: {
    opacity: 0.5,
  },
  achievementEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  achievementName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 3,
  },
  achievementDesc: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
  settingItem: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  settingText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  settingArrow: {
    fontSize: 24,
    color: '#ccc',
  },
});