import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { Typography } from '../../components/ui/Typography';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { theme } from '../../styles/theme';
import { register as apiRegister } from '@/ecar-backend/services';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';

export default function RegisterScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      showToast('Veuillez remplir tous les champs', 'error');
      return;
    }

    if (password.length < 6) {
      showToast('Le mot de passe doit contenir au moins 6 caractères', 'error');
      return;
    }

    if (!email.includes('@')) {
      showToast('Veuillez entrer un email valide', 'error');
      return;
    }
    
    setLoading(true);
    try {
      const user = await apiRegister(name, email, password);
      if (user) {
        await login(user);
        showToast('Compte créé avec succès !', 'success');
        setTimeout(() => router.replace('/(tabs)/home'), 500);
      } else {
        showToast('Échec de l\'inscription. Cet email est peut-être déjà utilisé.', 'error');
      }
    } catch (error: any) {
      const message = error?.message || 'Échec de l\'inscription. Veuillez réessayer.';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Typography variant="h1">Create Account</Typography>
          <Typography variant="body" color={theme.colors.secondary_text}>
            Join us to discover your dream car
          </Typography>
        </View>

        <View style={styles.form}>
          <Input
            label="Full Name"
            placeholder="John Doe"
            autoCapitalize="words"
            value={name}
            onChangeText={setName}
          />
          <Input
            label="Email"
            placeholder="hello@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <Input
            label="Password"
            placeholder="••••••••"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          
          <Button 
            title="Sign Up" 
            onPress={handleRegister} 
            loading={loading}
            style={styles.registerButton}
          />

          <View style={styles.footer}>
            <Typography variant="body" style={styles.footerText}>
              Already have an account?
            </Typography>
            <TouchableOpacity onPress={() => router.back()}>
              <Typography variant="label" color={theme.colors.primary_red}>
                Login
              </Typography>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  header: {
    marginBottom: theme.spacing.xl,
  },
  form: {
    width: '100%',
  },
  registerButton: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.lg,
  },
  footerText: {
    fontSize: 14,
  }
});