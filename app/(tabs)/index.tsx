import { Feather, Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#0d1117' }}>
      
      <ScrollView style={styles.container}>

        <View style={styles.header}>
          <Image
            source={{ uri: 'https://avatars.githubusercontent.com/u/9919?v=4' }}
            style={styles.avatar}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Natalia Lobato Prado</Text>
            <Text style={styles.username}>Natalia · she/her</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.statusBox}>
          <Ionicons name="happy-outline" size={18} color="#8b949e" />
          <Text style={styles.statusText}>Definir seu status</Text>
        </TouchableOpacity>

        <Text style={styles.bio}>
         Analista de Ecommerce
        </Text>

        <View style={styles.infoItem}>
          <Feather name="briefcase" size={16} color="#8b949e" />
          <Text style={styles.infoText}>@Encanto Presentes</Text>
        </View>

        <View style={styles.infoItem}>
          <Feather name="link" size={16} color="#8b949e" />
          <Text style={styles.infoText}>www.natalia.com.br</Text>
        </View>

        <View style={styles.infoItem}>
          <Feather name="mail" size={16} color="#8b949e" />
          <Text style={styles.infoText}>nlobato328@gmail.com</Text>
        </View>

        <Text style={styles.follow}>
          <Text style={styles.bold}>15</Text> seguidores ·{' '}
          <Text style={styles.bold}>12</Text> seguindo
        </Text>

        <View style={styles.divider} />

        <Text style={styles.readmeTitle}>
          Natalia/<Text style={styles.bold}>ReadMe.md</Text>
        </Text>

      </ScrollView>

      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Ionicons name="home-outline" size={22} color="#8b949e" />
          <Text style={styles.navText}>Home</Text>
        </View>

        <View style={styles.navItem}>
          <Ionicons name="mail-outline" size={22} color="#8b949e" />
          <Text style={styles.navText}>Inbox</Text>
        </View>

        <View style={styles.navItem}>
          <Ionicons name="compass-outline" size={22} color="#8b949e" />
          <Text style={styles.navText}>Explorar</Text>
        </View>

        <View style={styles.navItem}>
          <Ionicons name="person-circle" size={24} color="#fff" />
          <Text style={[styles.navText, { color: '#fff' }]}>Perfil</Text>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginRight: 15,
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },

  username: {
    fontSize: 14,
    color: '#8b949e',
    marginTop: 4,
  },

  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161b22',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    gap: 8,
  },

  statusText: {
    color: '#8b949e',
  },

  bio: {
    color: '#c9d1d9',
    marginBottom: 15,
    lineHeight: 20,
  },

  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },

  infoText: {
    color: '#c9d1d9',
  },

  follow: {
    marginTop: 10,
    color: '#c9d1d9',
  },

  bold: {
    fontWeight: 'bold',
    color: '#fff',
  },

  divider: {
    height: 1,
    backgroundColor: '#21262d',
    marginVertical: 20,
  },

  readmeTitle: {
    color: '#c9d1d9',
    marginBottom: 10,
  },

  readmeCard: {
    backgroundColor: '#161b22',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
    marginBottom: 100,
  },

  readmeImage: {
    width: 120,
    height: 120,
  },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#21262d',
    backgroundColor: '#0d1117',
  },

  navItem: {
    alignItems: 'center',
  },

  navText: {
    fontSize: 12,
    color: '#8b949e',
    marginTop: 4,
  },
});