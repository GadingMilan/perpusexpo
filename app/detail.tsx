import { View, Text, Pressable, ScrollView, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

export default function DetailScreen() {
  const { 
    id,
    title, 
    author, 
    year, 
    category, 
    available, 
    rating,
    description 
  } = useLocalSearchParams<{ 
    id: string;
    title: string; 
    author: string; 
    year: string;
    category: string;
    available: string;
    rating: string;
    description: string;
  }>();

  const isAvailable = available === 'true';
  const bookRating = parseFloat(rating || '0');

  const handleBorrow = () => {
    if (isAvailable) {
      Alert.alert(
        'Pinjam Buku',
        `Apakah Anda yakin ingin meminjam "${title}"?`,
        [
          { text: 'Batal', style: 'cancel' },
          { 
            text: 'Ya, Pinjam', 
            onPress: () => Alert.alert('Berhasil!', 'Buku berhasil dipinjam. Silakan ambil di perpustakaan.')
          }
        ]
      );
    } else {
      Alert.alert('Tidak Tersedia', 'Maaf, buku ini sedang dipinjam oleh siswa lain.');
    }
  };

  const handleAddToFavorite = () => {
    Alert.alert('Ditambahkan!', `"${title}" telah ditambahkan ke daftar favorit Anda.`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Hero Book Cover */}
      <View style={styles.heroCover}>
        <View style={styles.coverPlaceholder}>
          <Text style={styles.coverEmoji}>📖</Text>
        </View>
        
        {/* Availability Badge */}
        <View style={[
          styles.availabilityBadge,
          { backgroundColor: isAvailable ? '#4CAF50' : '#FF5252' }
        ]}>
          <Text style={styles.availabilityText}>
            {isAvailable ? '✓ Tersedia' : '✕ Sedang Dipinjam'}
          </Text>
        </View>
      </View>

      {/* Book Information */}
      <View style={styles.contentSection}>
        {/* Title and Author */}
        <Text style={styles.bookTitle}>{title}</Text>
        <Text style={styles.bookAuthor}>oleh {author}</Text>

        {/* Rating */}
        <View style={styles.ratingSection}>
          <View style={styles.ratingStars}>
            <Text style={styles.stars}>{'⭐'.repeat(Math.floor(bookRating))}</Text>
            <Text style={styles.ratingNumber}>{bookRating}/5</Text>
          </View>
          <Text style={styles.ratingCount}>(128 ulasan)</Text>
        </View>

        {/* Metadata Cards */}
        <View style={styles.metadataContainer}>
          <View style={styles.metadataCard}>
            <Text style={styles.metadataIcon}>📅</Text>
            <Text style={styles.metadataLabel}>Tahun</Text>
            <Text style={styles.metadataValue}>{year}</Text>
          </View>

          <View style={styles.metadataCard}>
            <Text style={styles.metadataIcon}>🏷️</Text>
            <Text style={styles.metadataLabel}>Kategori</Text>
            <Text style={styles.metadataValue}>{category}</Text>
          </View>

          <View style={styles.metadataCard}>
            <Text style={styles.metadataIcon}>📚</Text>
            <Text style={styles.metadataLabel}>Halaman</Text>
            <Text style={styles.metadataValue}>342</Text>
          </View>
        </View>

        {/* Description Section */}
        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>Deskripsi Buku</Text>
          <Text style={styles.descriptionText}>
            {description || 'Buku ini tersedia di perpustakaan dan dapat dipinjam oleh siswa. Nikmati pengalaman membaca yang menyenangkan dan perluas wawasan Anda.'}
          </Text>
        </View>

        {/* Additional Info */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Informasi Tambahan</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>📍 Lokasi Rak</Text>
            <Text style={styles.infoValue}>Rak B - No. 15</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>🌐 Bahasa</Text>
            <Text style={styles.infoValue}>Bahasa Indonesia</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>📖 Penerbit</Text>
            <Text style={styles.infoValue}>Gramedia Pustaka Utama</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>🔖 ISBN</Text>
            <Text style={styles.infoValue}>978-602-03-xxxx-x</Text>
          </View>
        </View>

        {/* Borrowing Rules */}
        <View style={styles.rulesSection}>
          <Text style={styles.sectionTitle}>⚠️ Ketentuan Peminjaman</Text>
          <Text style={styles.ruleItem}>• Maksimal peminjaman 7 hari</Text>
          <Text style={styles.ruleItem}>• Denda keterlambatan Rp 1.000/hari</Text>
          <Text style={styles.ruleItem}>• Maksimal 3 buku per siswa</Text>
          <Text style={styles.ruleItem}>• Jaga kebersihan buku</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionSection}>
        <Pressable
          style={styles.favoriteButton}
          onPress={handleAddToFavorite}
        >
          <Text style={styles.favoriteIcon}>⭐</Text>
        </Pressable>

        <Pressable
          style={[
            styles.borrowButton,
            !isAvailable && styles.borrowButtonDisabled
          ]}
          onPress={handleBorrow}
        >
          <Text style={styles.borrowButtonText}>
            {isAvailable ? '📚 Pinjam Buku' : '🔒 Tidak Tersedia'}
          </Text>
        </Pressable>
      </View>

      {/* Back Button */}
      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backButtonText}>← Kembali ke Katalog</Text>
      </Pressable>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  heroCover: {
    backgroundColor: '#667eea',
    height: 280,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  coverPlaceholder: {
    width: 160,
    height: 220,
    backgroundColor: 'white',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  coverEmoji: {
    fontSize: 70,
  },
  availabilityBadge: {
    position: 'absolute',
    bottom: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    elevation: 3,
  },
  availabilityText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  contentSection: {
    padding: 20,
  },
  bookTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    lineHeight: 34,
  },
  bookAuthor: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  ratingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  ratingStars: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  stars: {
    fontSize: 18,
    marginRight: 8,
  },
  ratingNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  ratingCount: {
    fontSize: 14,
    color: '#666',
  },
  metadataContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  metadataCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  metadataIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  metadataLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  metadataValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  descriptionSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 15,
    color: '#666',
    lineHeight: 24,
    textAlign: 'justify',
  },
  infoSection: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  rulesSection: {
    backgroundColor: '#FFF3E0',
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  ruleItem: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
    lineHeight: 20,
  },
  actionSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  favoriteButton: {
    backgroundColor: 'white',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  favoriteIcon: {
    fontSize: 28,
  },
  borrowButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  borrowButtonDisabled: {
    backgroundColor: '#ccc',
  },
  borrowButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    marginHorizontal: 20,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  backButtonText: {
    color: '#667eea',
    fontSize: 16,
    fontWeight: '600',
  },
});