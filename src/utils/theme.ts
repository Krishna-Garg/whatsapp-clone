import { moderateScale, verticalScale } from 'react-native-size-matters';

export const colors = {
  primary: '#075E54',    // WhatsApp green
  secondary: '#128C7E',
  background: '#E5E5E5',
  white: '#FFFFFF',
  text: '#000000',
  placeholder: '#AAAAAA',
  error: '#FF3B30',
};

export const spacing = {
  xs: moderateScale(4),
  sm: moderateScale(8),
  md: moderateScale(16),
  lg: moderateScale(24),
  xl: moderateScale(32),
};

export const fontSize = {
  small: moderateScale(12),
  medium: moderateScale(14),
  large: moderateScale(18),
  xlarge: moderateScale(22),
};

export const borderRadius = {
  sm: moderateScale(8),
  md: moderateScale(12),
  lg: moderateScale(20),
  round: moderateScale(30),
};