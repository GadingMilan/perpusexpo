import { View, Text, FlatList, Pressable, TextInput, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useState } from 'react';

interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  category: string;
  available: boolean;
  rating: number;
  description: string;
}

const books: Book[] = [
  { 
    id: '1', 
    title: 'Laskar Pelangi', 
    author: 'Andrea Hirata', 
    year: 2005,
    category: 'Fiksi',
    available: true,
    rating: 4.5,
    description: 'Kisah inspiratif tentang sepuluh anak dari keluarga miskin yang berjuang untuk mendapatkan pendidikan.'
  },
  { 
    id: '2', 
    title: 'Bumi', 
    author: 'Tere Liye', 
    year: 2014,
    category: 'Fantasi',
    available: true,
    rating: 4.7,
    description: 'Petualangan fantasi tentang dunia paralel dan kekuatan supernatural.'
  },
  { 
    id: '3', 
    title: 'Negeri 5 Menara', 
    author: 'Ahmad Fuadi', 
    year: 2009,
    category: 'Inspiratif',
    available: false,
    rating: 4.6,
    description: 'Cerita tentang perjuangan enam santri meraih mimpi di pesantren.'
  },
  { 
    id: '4', 
    title: 'Perahu Kertas', 
    author: 'Dee Lestari', 
    year: 2009,
    category: 'Roman',
    available: true,
    rating: 4.4,
    description: 'Kisah cinta yang penuh dengan seni, musik, dan pencarian jati diri.'
  },
  { 
    id: '5', 
    title: 'Ronggeng Dukuh Paruk', 
    author: 'Ahmad Tohari', 
    year: 1982,
    category: 'Fiksi',
    available: true,
    rating: 4.3,
    description: 'Novel tentang tradisi ronggeng dan kehidupan masyarakat Jawa.'
  },
];

export default function BookListScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const categories = ['Semua', 'Fiksi', 'Fantasi', 'Inspiratif', 'Roman'];

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Katalog Buku 📚</Text>
        <Text style={styles.headerSubtitle}>
          {filteredBooks.length} buku tersedia
        </Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari judul atau penulis..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </Pressable>
        )}
      </View>

      {/* Category Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
      >
        {categories.map((category) => (
          <Pressable
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.categoryChipActive
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive
              ]}
            >
              {category}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Book List */}
      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            style={styles.bookCard}
            onPress={() =>
              router.push({
                pathname: '../detail',
                params: {
                  id: item.id,
                  title: item.title,
                  author: item.author,
                  year: item.year.toString(),
                  category: item.category,
                  available: item.available.toString(),
                  rating: item.rating.toString(),
                  description: item.description,
                },
              })
            }
          >
            {/* Book Cover Placeholder */}
            <View style={styles.bookCover}>
              <Text style={styles.bookCoverEmoji}>📖</Text>
              <View style={[
                styles.availabilityBadge,
                { backgroundColor: item.available ? '#4CAF50' : '#FF5252' }
              ]}>
                <Text style={styles.availabilityText}>
                  {item.available ? '✓ Tersedia' : '✕ Dipinjam'}
                </Text>
              </View>
            </View>

            {/* Book Info */}
            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle} numberOfLines={2}>
                {item.title}
              </Text>
              
              <Text style={styles.bookAuthor}>✍️ {item.author}</Text>
              
              <View style={styles.bookMeta}>
                <View style={styles.metaItem}>
                  <Text style={styles.metaIcon}>📅</Text>
                  <Text style={styles.metaText}>{item.year}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaIcon}>🏷️</Text>
                  <Text style={styles.metaText}>{item.category}</Text>
                </View>
              </View>

              {/* Rating */}
              <View style={styles.ratingContainer}>
                <Text style={styles.ratingStars}>
                  {'⭐'.repeat(Math.floor(item.rating))}
                </Text>
                <Text style={styles.ratingText}>{item.rating}/5</Text>
              </View>

              {/* Description Preview */}
              <Text style={styles.bookDescription} numberOfLines={2}>
                {item.description}
              </Text>

              {/* Action Button */}
              <View style={styles.actionButton}>
                <Text style={styles.actionButtonText}>Lihat Detail ›</Text>
              </View>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={styles.emptyText}>Tidak ada buku ditemukan</Text>
            <Text style={styles.emptySubtext}>Coba kata kunci lain</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#667eea',
    padding: 20,
    paddingTop: 60,
    paddingBottom: 25,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    margin: 20,
    marginBottom: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  clearIcon: {
    fontSize: 18,
    color: '#999',
    padding: 5,
  },
  categoryContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  categoryChip: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  categoryChipActive: {
    backgroundColor: '#667eea',
    borderColor: '#667eea',
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: 'white',
  },
  listContainer: {
    padding: 20,
    paddingTop: 5,
  },
  bookCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bookCover: {
    backgroundColor: '#f0f0f0',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  bookCoverEmoji: {
    fontSize: 50,
  },
  availabilityBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
  },
  availabilityText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
  },
  bookInfo: {
    padding: 15,
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  bookAuthor: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  bookMeta: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  metaIcon: {
    fontSize: 14,
    marginRight: 5,
  },
  metaText: {
    fontSize: 13,
    color: '#666',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  ratingStars: {
    fontSize: 14,
    marginRight: 5,
  },
  ratingText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '600',
  },
  bookDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 12,
  },
  actionButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#667eea',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
  },
});