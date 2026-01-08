import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../../../components/ui/ScreenContainer';
import { Typography } from '../../../components/ui/Typography';
import { Input } from '../../../components/ui/Input';
import { theme } from '../../../styles/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { Ionicons } from '@expo/vector-icons';

export default function EditProfileScreen() {
  const router = useRouter();
  const { user, login } = useAuth();
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  
  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState(user?.address || '');

  useEffect(() => {
    if (user) {
      setUsername(user.username || '');
      setEmail(user.email || '');
      setAddress(user.address || '');
    }
  }, [user]);

  const handleSave = async () => {
    if (!username.trim()) {
      showToast('Le nom d\'utilisateur est requis', 'error');
      return;
    }
    if (!email.trim()) {
      showToast('L\'email est requis', 'error');
      return;
    }

    setIsLoading(true);
    try {
      // Update the user in context (in a real app, you'd call an API here)
      const updatedUser = {
        ...user!,
        username: username.trim(),
        email: email.trim(),
        address: address.trim(),
      };
      
      await login(updatedUser);
      showToast('Profil mis à jour avec succès', 'success');
      setTimeout(() => router.back(), 500);
    } catch (error) {
      showToast('Impossible de mettre à jour le profil', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const getInitials = () => {
    if (!username) return 'U';
    return username.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (!user) {
    return (
      <ScreenContainer>
        <View style={styles.centerContainer}>
          <Typography variant="body">Veuillez vous connecter</Typography>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.primary_text} />
        </TouchableOpacity>
        <Typography variant="h2">Modifier le profil</Typography>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarPlaceholder}>
              <Typography variant="h1" color={theme.colors.primary_red}>{getInitials()}</Typography>
            </View>
            <TouchableOpacity style={styles.editAvatarButton}>
              <Ionicons name="camera" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <Typography variant="caption" color={theme.colors.secondary_text} style={styles.avatarHint}>
            Appuyez pour changer la photo
          </Typography>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Typography variant="label" color={theme.colors.secondary_text} style={styles.inputLabel}>
              Nom d'utilisateur
            </Typography>
            <Input
              placeholder="Votre nom d'utilisateur"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.inputGroup}>
            <Typography variant="label" color={theme.colors.secondary_text} style={styles.inputLabel}>
              Email
            </Typography>
            <Input
              placeholder="votre@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Typography variant="label" color={theme.colors.secondary_text} style={styles.inputLabel}>
              Adresse
            </Typography>
            <Input
              placeholder="Votre adresse"
              value={address}
              onChangeText={setAddress}
              autoCapitalize="sentences"
            />
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity 
          style={[styles.saveButton, isLoading && styles.saveButtonDisabled]} 
          onPress={handleSave}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <Typography variant="label" color="#FFFFFF" style={{ marginBottom: 0 }}>
            {isLoading ? "Enregistrement..." : "Enregistrer les modifications"}
          </Typography>
        </TouchableOpacity>

        {/* Cancel Link */}
        <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
          <Typography variant="body" color={theme.colors.secondary_text}>
            Annuler
          </Typography>
        </TouchableOpacity>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  placeholder: {
    width: 40,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  avatarContainer: {
    position: 'relative',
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
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.primary_text,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.primary_bg,
  },
  avatarHint: {
    marginTop: theme.spacing.sm,
  },
  form: {
    gap: theme.spacing.md,
  },
  inputGroup: {
    marginBottom: theme.spacing.sm,
  },
  inputLabel: {
    marginBottom: theme.spacing.xs,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  saveButton: {
    marginTop: theme.spacing.xl,
    backgroundColor: theme.colors.primary_red,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: theme.colors.primary_grey,
    opacity: 0.7,
  },
  cancelButton: {
    alignItems: 'center',
    padding: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
});
