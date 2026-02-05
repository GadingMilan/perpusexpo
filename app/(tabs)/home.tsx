import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Hero Section dengan Gradient */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.heroSection}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.heroTitle}>📚 Perpustakaan Digital</Text>
        <Text style={styles.heroSubtitle}>
          Jelajahi dunia pengetahuan dalam genggaman Anda
        </Text>
      </LinearGradient>

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>Selamat Datang! 👋</Text>
        <Text style={styles.welcomeSubtext}>
          Temukan buku favorit Anda dan mulai petualangan membaca
        </Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: '#4CAF50' }]}>
          <Text style={styles.statIcon}>📖</Text>
          <Text style={styles.statNumber}>120</Text>
          <Text style={styles.statLabel}>Total Buku</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: '#2196F3' }]}>
          <Text style={styles.statIcon}>📕</Text>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Dipinjam</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: '#FF9800' }]}>
          <Text style={styles.statIcon}>⭐</Text>
          <Text style={styles.statNumber}>15</Text>
          <Text style={styles.statLabel}>Favorit</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActionsSection}>
        <Text style={styles.sectionTitle}>Menu Cepat</Text>
        
        <Pressable
          style={styles.actionButton}
          onPress={() => router.push('/(tabs)/books')}
        >
          <View style={styles.actionButtonContent}>
            <View style={[styles.actionIcon, { backgroundColor: '#E3F2FD' }]}>
              <Text style={styles.actionIconText}>📚</Text>
            </View>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionTitle}>Katalog Buku</Text>
              <Text style={styles.actionSubtitle}>Telusuri semua koleksi buku</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </View>
        </Pressable>

        <Pressable
          style={styles.actionButton}
          onPress={() => router.push('/(tabs)/profile')}
        >
          <View style={styles.actionButtonContent}>
            <View style={[styles.actionIcon, { backgroundColor: '#F3E5F5' }]}>
              <Text style={styles.actionIconText}>👤</Text>
            </View>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionTitle}>Profil Saya</Text>
              <Text style={styles.actionSubtitle}>Lihat buku yang dipinjam</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </View>
        </Pressable>

        <Pressable
          style={styles.actionButton}
          onPress={() => router.push('/(tabs)/about')}
        >
          <View style={styles.actionButtonContent}>
            <View style={[styles.actionIcon, { backgroundColor: '#E8F5E9' }]}>
              <Text style={styles.actionIconText}>ℹ️</Text>
            </View>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionTitle}>Tentang</Text>
              <Text style={styles.actionSubtitle}>Info aplikasi perpustakaan</Text>
            </View>
            <Text style={styles.actionArrow}>›</Text>
          </View>
        </Pressable>
      </View>

      {/* Featured Section */}
      <View style={styles.featuredSection}>
        <Text style={styles.sectionTitle}>Buku Populer 🔥</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.featuredCard}>
            <Text style={styles.featuredEmoji}>📖</Text>
            <Text style={styles.featuredTitle}>Laskar Pelangi</Text>
            <Text style={styles.featuredAuthor}>Andrea Hirata</Text>
          </View>
          <View style={styles.featuredCard}>
            <Text style={styles.featuredEmoji}>🌍</Text>
            <Text style={styles.featuredTitle}>Bumi</Text>
            <Text style={styles.featuredAuthor}>Tere Liye</Text>
          </View>
          <View style={styles.featuredCard}>
            <Text style={styles.featuredEmoji}>🕌</Text>
            <Text style={styles.featuredTitle}>Negeri 5 Menara</Text>
            <Text style={styles.featuredAuthor}>Ahmad Fuadi</Text>
          </View>
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  heroSection: {
    padding: 30,
    paddingTop: 60,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 22,
  },
  welcomeSection: {
    padding: 20,
    marginTop: 10,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  welcomeSubtext: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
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
    fontSize: 30,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  quickActionsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  actionButton: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  actionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  actionIconText: {
    fontSize: 24,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 13,
    color: '#666',
  },
  actionArrow: {
    fontSize: 30,
    color: '#ccc',
    fontWeight: '300',
  },
  featuredSection: {
    padding: 20,
    paddingBottom: 30,
  },
  featuredCard: {
    backgroundColor: 'white',
    width: 150,
    padding: 20,
    borderRadius: 15,
    marginRight: 15,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  featuredEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  featuredTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  featuredAuthor: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});