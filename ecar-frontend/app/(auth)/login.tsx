import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { Typography } from '../../components/ui/Typography';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { theme } from '../../styles/theme';
import { login as apiLogin } from '@/ecar-backend/services';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      showToast('Veuillez remplir tous les champs', 'error');
      return;
    }
    
    setLoading(true);
    try {
      const user = await apiLogin(email, password);
      if (user) {
        await login(user);
        showToast('Connexion réussie !', 'success');
        setTimeout(() => router.replace('/(tabs)/home'), 500);
      } else {
        showToast('Email ou mot de passe incorrect', 'error');
      }
    } catch (error: any) {
      const message = error?.message || 'Échec de la connexion. Veuillez réessayer.';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer centered>
      <View style={styles.header}>
        <Typography variant="h1" center>Welcome Back</Typography>
        <Typography variant="body" center color={theme.colors.secondary_text}>
          Sign in to continue your journey
        </Typography>
      </View>

      <View style={styles.form}>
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
        
        <TouchableOpacity style={styles.forgotPassword}>
          <Typography variant="caption" color={theme.colors.primary_red}>
            Forgot Password?
          </Typography>
        </TouchableOpacity>

        <Button 
          title="Login" 
          onPress={handleLogin} 
          loading={loading}
          style={styles.loginButton}
        />

        <View style={styles.footer}>
          <Typography variant="body" style={styles.footerText}>
            Don't have an account?
          </Typography>
          <TouchableOpacity onPress={() => router.push('/register')}>
            <Typography variant="label" color={theme.colors.primary_red}>
              Sign Up
            </Typography>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: theme.spacing.xl,
    width: '100%',
  },
  form: {
    width: '100%',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: theme.spacing.lg,
  },
  loginButton: {
    marginBottom: theme.spacing.lg,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  footerText: {
    fontSize: 14,
  }
});