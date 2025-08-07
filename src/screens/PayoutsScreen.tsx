import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, colors } from '../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';

interface Transaction {
  id: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  jobId?: string;
}

interface BankAccount {
  id: string;
  accountNumber: string;
  bankName: string;
  ifsc: string;
  accountHolder: string;
  isDefault: boolean;
}

export default function PayoutsScreen() {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('overview');
  const [showBankDetails, setShowBankDetails] = useState(false);

  const totalEarnings = 45280;
  const pendingAmount = 3420;
  const availableBalance = 41860;
  const thisMonthEarnings = 12840;

  const transactions: Transaction[] = [
    {
      id: '1',
      amount: 1200,
      type: 'credit',
      description: 'Job Payment - AC Repair',
      date: '2024-01-15T14:30:00Z',
      status: 'completed',
      jobId: 'UC001',
    },
    {
      id: '2',
      amount: 800,
      type: 'credit',
      description: 'Job Payment - Plumbing Service',
      date: '2024-01-14T16:45:00Z',
      status: 'completed',
      jobId: 'UC002',
    },
    {
      id: '3',
      amount: 1500,
      type: 'credit',
      description: 'Job Payment - Electrical Work',
      date: '2024-01-14T10:20:00Z',
      status: 'pending',
      jobId: 'UC003',
    },
    {
      id: '4',
      amount: 2000,
      type: 'debit',
      description: 'Payout to Bank Account',
      date: '2024-01-13T18:00:00Z',
      status: 'completed',
    },
    {
      id: '5',
      amount: 950,
      type: 'credit',
      description: 'Job Payment - Home Cleaning',
      date: '2024-01-12T11:15:00Z',
      status: 'completed',
      jobId: 'UC004',
    },
  ];

  const bankAccount: BankAccount = {
    id: '1',
    accountNumber: '****1234',
    bankName: 'State Bank of India',
    ifsc: 'SBIN0001234',
    accountHolder: 'Ravi Kumar',
    isDefault: true,
  };

  const getTransactionIcon = (transaction: Transaction) => {
    if (transaction.type === 'credit') {
      return 'trending-up-outline';
    } else {
      return 'trending-down-outline';
    }
  };

  const getTransactionColor = (transaction: Transaction) => {
    if (transaction.type === 'credit') {
      return colors.green500;
    } else {
      return colors.red500;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return colors.green500;
      case 'pending':
        return colors.yellow500;
      case 'failed':
        return colors.red500;
      default:
        return colors.gray500;
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'completed':
        return colors.green100;
      case 'pending':
        return colors.yellow100;
      case 'failed':
        return colors.red100;
      default:
        return colors.gray100;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const renderTransaction = (transaction: Transaction) => (
    <View key={transaction.id} style={[globalStyles.card, { marginBottom: 12 }]}>
      <View style={[globalStyles.rowBetween, { marginBottom: 8 }]}>
        <View style={globalStyles.row}>
          <View style={[
            globalStyles.iconContainerSmall,
            { backgroundColor: getTransactionColor(transaction) + '20', marginRight: 12 }
          ]}>
            <Ionicons 
              name={getTransactionIcon(transaction) as any} 
              size={16} 
              color={getTransactionColor(transaction)} 
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[globalStyles.bodyText, { fontWeight: '500', marginBottom: 2 }]}>
              {transaction.description}
            </Text>
            <Text style={globalStyles.captionText}>
              {formatDate(transaction.date)}
            </Text>
          </View>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={[
            globalStyles.bodyText,
            { 
              fontWeight: '600',
              color: getTransactionColor(transaction),
              marginBottom: 4,
            }
          ]}>
            {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
          </Text>
          <View style={[
            globalStyles.statusBadge,
            { backgroundColor: getStatusBgColor(transaction.status) }
          ]}>
            <Text style={{
              fontSize: 10,
              fontWeight: '500',
              color: getStatusColor(transaction.status),
              textTransform: 'capitalize',
            }}>
              {transaction.status}
            </Text>
          </View>
        </View>
      </View>
      {transaction.jobId && (
        <Text style={[globalStyles.captionText, { color: colors.blue500 }]}>
          Job ID: {transaction.jobId}
        </Text>
      )}
    </View>
  );

  const renderOverview = () => (
    <View>
      {/* Earnings Summary */}
      <View style={[globalStyles.card, { marginBottom: 24 }]}>
        <Text style={[globalStyles.subtitle, { marginBottom: 16 }]}>Earnings Summary</Text>
        
        <View style={[globalStyles.grid2, { marginBottom: 16 }]}>
          <View style={globalStyles.gridItem2}>
            <Text style={[globalStyles.captionText, { marginBottom: 4 }]}>Total Earnings</Text>
            <Text style={[globalStyles.title, { fontSize: 24, color: colors.green600 }]}>
              ₹{totalEarnings.toLocaleString()}
            </Text>
          </View>
          <View style={globalStyles.gridItem2}>
            <Text style={[globalStyles.captionText, { marginBottom: 4 }]}>This Month</Text>
            <Text style={[globalStyles.title, { fontSize: 24, color: colors.blue600 }]}>
              ₹{thisMonthEarnings.toLocaleString()}
            </Text>
          </View>
        </View>

        <View style={[globalStyles.grid2, { marginBottom: 0 }]}>
          <View style={globalStyles.gridItem2}>
            <Text style={[globalStyles.captionText, { marginBottom: 4 }]}>Available Balance</Text>
            <Text style={[globalStyles.bodyText, { fontWeight: '600', color: colors.gray900 }]}>
              ₹{availableBalance.toLocaleString()}
            </Text>
          </View>
          <View style={globalStyles.gridItem2}>
            <Text style={[globalStyles.captionText, { marginBottom: 4 }]}>Pending Amount</Text>
            <Text style={[globalStyles.bodyText, { fontWeight: '600', color: colors.yellow600 }]}>
              ₹{pendingAmount.toLocaleString()}
            </Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={[globalStyles.grid2, { marginBottom: 24 }]}>
        <TouchableOpacity 
          style={[globalStyles.cardSmall, globalStyles.center, globalStyles.gridItem2, { marginRight: 8 }]}
          onPress={() => setShowBankDetails(true)}
        >
          <View style={[globalStyles.iconContainer, { backgroundColor: colors.blue500, marginBottom: 12 }]}>
            <Ionicons name="card-outline" size={24} color={colors.white} />
          </View>
          <Text style={[globalStyles.smallText, { fontWeight: '500', textAlign: 'center' }]}>
            Bank Account
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[globalStyles.cardSmall, globalStyles.center, globalStyles.gridItem2, { marginLeft: 8 }]}
        >
          <View style={[globalStyles.iconContainer, { backgroundColor: colors.green500, marginBottom: 12 }]}>
            <Ionicons name="download-outline" size={24} color={colors.white} />
          </View>
          <Text style={[globalStyles.smallText, { fontWeight: '500', textAlign: 'center' }]}>
            Withdraw Funds
          </Text>
        </TouchableOpacity>
      </View>

      {/* Recent Transactions */}
      <View>
        <View style={[globalStyles.rowBetween, { marginBottom: 16 }]}>
          <Text style={globalStyles.subtitle}>Recent Transactions</Text>
          <TouchableOpacity onPress={() => setActiveTab('transactions')}>
            <Text style={[globalStyles.smallText, { color: colors.blue500, fontWeight: '500' }]}>
              View All
            </Text>
          </TouchableOpacity>
        </View>
        {transactions.slice(0, 3).map(renderTransaction)}
      </View>
    </View>
  );

  const renderTransactions = () => (
    <View>
      <Text style={[globalStyles.subtitle, { marginBottom: 16 }]}>All Transactions</Text>
      {transactions.map(renderTransaction)}
    </View>
  );

  const tabs = ['overview', 'transactions'];

  return (
    <SafeAreaView style={globalStyles.container}>
      {/* Header */}
      <View style={globalStyles.header}>
        <View style={globalStyles.row}>
          <TouchableOpacity 
            style={globalStyles.iconContainer}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.gray600} />
          </TouchableOpacity>
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text style={globalStyles.headerTitle}>Payouts</Text>
            <Text style={globalStyles.headerSubtitle}>₹{availableBalance.toLocaleString()} available</Text>
          </View>
        </View>
        <TouchableOpacity style={globalStyles.iconContainer}>
          <Ionicons name="download-outline" size={24} color={colors.blue500} />
        </TouchableOpacity>
      </View>

      {/* Tab Switcher */}
      <View style={[globalStyles.padding, { backgroundColor: colors.white }]}>
        <View style={{
          flexDirection: 'row',
          backgroundColor: colors.gray100,
          borderRadius: 12,
          padding: 4,
          marginBottom: 16,
        }}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={{
                flex: 1,
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderRadius: 8,
                backgroundColor: activeTab === tab ? colors.white : 'transparent',
                alignItems: 'center',
              }}
            >
              <Text style={{
                fontSize: 14,
                fontWeight: '500',
                color: activeTab === tab ? colors.blue600 : colors.gray500,
                textTransform: 'capitalize',
              }}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Content */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={[globalStyles.padding, globalStyles.bottomTabsSpacing]}>
        {activeTab === 'overview' ? renderOverview() : renderTransactions()}
      </ScrollView>

      {/* Bank Details Modal */}
      <Modal
        visible={showBankDetails}
        animationType="slide"
        transparent
        onRequestClose={() => setShowBankDetails(false)}
      >
        <View style={globalStyles.modalOverlay}>
          <View style={globalStyles.modalContainer}>
            <View style={globalStyles.modalHeader}>
              <Text style={globalStyles.modalTitle}>Bank Account</Text>
              <TouchableOpacity 
                onPress={() => setShowBankDetails(false)}
                style={[globalStyles.iconContainerSmall, { backgroundColor: colors.gray100 }]}
              >
                <Ionicons name="close" size={20} color={colors.gray600} />
              </TouchableOpacity>
            </View>

            <View style={globalStyles.modalContent}>
              <View style={[globalStyles.card, { backgroundColor: colors.blue50, borderColor: colors.blue200, marginBottom: 24 }]}>
                <View style={[globalStyles.row, { marginBottom: 16 }]}>
                  <View style={[globalStyles.iconContainer, { backgroundColor: colors.blue500, marginRight: 12 }]}>
                    <Ionicons name="card-outline" size={24} color={colors.white} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[globalStyles.bodyText, { fontWeight: '600', marginBottom: 4 }]}>
                      {bankAccount.bankName}
                    </Text>
                    <Text style={globalStyles.smallText}>{bankAccount.accountHolder}</Text>
                  </View>
                  {bankAccount.isDefault && (
                    <View style={[globalStyles.statusBadge, { backgroundColor: colors.green100 }]}>
                      <Text style={globalStyles.statusTextCompleted}>Default</Text>
                    </View>
                  )}
                </View>

                <View style={[globalStyles.grid2, { marginBottom: 0 }]}>
                  <View style={globalStyles.gridItem2}>
                    <Text style={[globalStyles.captionText, { marginBottom: 4 }]}>Account Number</Text>
                    <Text style={[globalStyles.smallText, { fontWeight: '500' }]}>
                      {bankAccount.accountNumber}
                    </Text>
                  </View>
                  <View style={globalStyles.gridItem2}>
                    <Text style={[globalStyles.captionText, { marginBottom: 4 }]}>IFSC Code</Text>
                    <Text style={[globalStyles.smallText, { fontWeight: '500' }]}>
                      {bankAccount.ifsc}
                    </Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity style={[globalStyles.primaryButton, { marginBottom: 16 }]}>
                <View style={globalStyles.row}>
                  <Ionicons name="create-outline" size={20} color={colors.white} />
                  <Text style={[globalStyles.primaryButtonText, { marginLeft: 8 }]}>
                    Update Bank Details
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={globalStyles.secondaryButton}>
                <View style={globalStyles.row}>
                  <Ionicons name="add-outline" size={20} color={colors.gray600} />
                  <Text style={[globalStyles.secondaryButtonText, { marginLeft: 8 }]}>
                    Add New Account
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}