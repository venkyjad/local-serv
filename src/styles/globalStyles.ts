import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const colors = {
  primary: '#3B82F6',
  primaryLight: '#DBEAFE',
  secondary: '#6B7280',
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  red500: '#EF4444',
  red100: '#FEE2E2',
  red600: '#DC2626',
  green500: '#10B981',
  green100: '#DCFCE7',
  green600: '#059669',
  yellow500: '#F59E0B',
  yellow100: '#FEF3C7',
  yellow600: '#D97706',
  blue500: '#3B82F6',
  blue100: '#DBEAFE',
  blue600: '#2563EB',
  orange500: '#F97316',
  purple500: '#8B5CF6',
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray50,
  },
  
  // Headers
  header: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray900,
  },
  
  headerSubtitle: {
    fontSize: 14,
    color: colors.gray500,
  },
  
  // Cards
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  
  cardSmall: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  
  // Typography
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.gray900,
  },
  
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray900,
  },
  
  bodyText: {
    fontSize: 16,
    color: colors.gray700,
  },
  
  smallText: {
    fontSize: 14,
    color: colors.gray500,
  },
  
  captionText: {
    fontSize: 12,
    color: colors.gray400,
  },
  
  // Buttons
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  secondaryButtonText: {
    color: colors.gray600,
    fontSize: 16,
    fontWeight: '600',
  },
  
  // Input
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.gray900,
  },
  
  // Layout
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  column: {
    flexDirection: 'column',
  },
  
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Spacing
  padding: {
    padding: 16,
  },
  
  paddingHorizontal: {
    paddingHorizontal: 16,
  },
  
  paddingVertical: {
    paddingVertical: 16,
  },
  
  margin: {
    margin: 16,
  },
  
  marginBottom: {
    marginBottom: 16,
  },
  
  // Grid
  grid2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  
  gridItem2: {
    width: '48%',
  },
  
  // Status badges
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  statusPending: {
    backgroundColor: colors.yellow100,
  },
  
  statusAccepted: {
    backgroundColor: colors.blue100,
  },
  
  statusCompleted: {
    backgroundColor: colors.green100,
  },
  
  statusCancelled: {
    backgroundColor: colors.red100,
  },
  
  statusTextPending: {
    color: colors.yellow600,
    fontSize: 12,
    fontWeight: '500',
  },
  
  statusTextAccepted: {
    color: colors.blue600,
    fontSize: 12,
    fontWeight: '500',
  },
  
  statusTextCompleted: {
    color: colors.green600,
    fontSize: 12,
    fontWeight: '500',
  },
  
  statusTextCancelled: {
    color: colors.red600,
    fontSize: 12,
    fontWeight: '500',
  },
  
  // Icons
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  iconContainerSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Bottom navigation spacing
  bottomTabsSpacing: {
    paddingBottom: 80,
  },
  
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  
  modalContainer: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: height * 0.85,
    paddingTop: 24,
  },
  
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.gray900,
  },
  
  modalContent: {
    paddingHorizontal: 24,
  },
});

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};