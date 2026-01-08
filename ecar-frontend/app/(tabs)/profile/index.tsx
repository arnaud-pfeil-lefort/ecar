import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../../../components/ui/ScreenContainer';
import { Typography } from '../../../components/ui/Typography';
import { Button } from '../../../components/ui/Button';
import { theme } from '../../../styles/theme';
import { useAuth } from '@/contexts/AuthContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  const handleEditProfile = () => {
    router.push('/(tabs)/profile/edit-profile');
  };

  const getInitials = () => {
    if (!user?.username) return 'U';
    return user.username.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Typography variant="h1">Mon Profil</Typography>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarPlaceholder}>
              <Typography variant="h1" color={theme.colors.primary_red}>{getInitials()}</Typography>
            </View>
          </View>
          
          <View style={styles.userInfo}>
            <Typography variant="h2" center>{user?.username || 'Invité'}</Typography>
            <Typography variant="body" center color={theme.colors.secondary_text}>{user?.email || ''}</Typography>
            {user?.address && (
              <Typography variant="caption" center color={theme.colors.secondary_text}>{user.address}</Typography>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Typography variant="label" style={styles.sectionTitle}>Paramètres du compte</Typography>
          
          <Button 
            title="Modifier le profil" 
            variant="secondary" 
            style={styles.menuButton}
            onPress={handleEditProfile}
          />
          <Button 
            title="Notifications" 
            variant="secondary" 
            style={styles.menuButton}
            onPress={() => {}}
          />
          <Button 
            title="Confidentialité & Sécurité" 
            variant="secondary" 
            style={styles.menuButton}
            onPress={() => {}}
          />
        </View>

        <View style={styles.section}>
          <Button 
            title="Déconnexion" 
            variant="outline" 
            onPress={handleLogout}
          />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: theme.spacing.lg,
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
    padding: theme.spacing.lg,
    backgroundColor: '#FFFFFF',
    borderRadius: theme.radii.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  avatarContainer: {
    marginBottom: theme.spacing.md,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.secondary_bg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.primary_red,
  },
  userInfo: {
    gap: theme.spacing.xs,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
    color: theme.colors.secondary_text,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  menuButton: {
    marginBottom: theme.spacing.sm,
    alignItems: 'flex-start', // Left align text for menu items
  },
});