import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import ForgotPasswordOTPScreen from '../screens/ForgotPasswordOTPScreen';
import ChangePasswordScreen from '../screens/ChangePasswordScreen';
import PasswordChangedScreen from '../screens/PasswordChangedScreen';
import BottomTabNavigator from './BottomTabNavigator';
import BranchScreen from '../screens/BranchScreen';
import InterestRateScreen from '../screens/InterestRateScreen';
import ExchangeScreen from '../screens/ExchangeScreen';
import TransferScreen from '../screens/TransferScreen';
import ConfirmScreen from '../screens/ConfirmScreen';
import TransferCardConfirmationScreen from '../screens/TransferCardConfirmationScreen';
import ConfirmAnotherBankScreen from '../screens/ConfirmAnotherBankScreen';
import ChatDetailScreen from '../screens/ChatDetailScreen';
import AppInformationScreen from '../screens/AppInformationScreen';
import TransactionReportScreen from '../screens/TransactionReportScreen';
import AccountAndCardScreen from '../screens/AccountAndCardScreen';
import CardDetailScreen from '../screens/CardDetailScreen';
import WithdrawScreen from '../screens/WithdrawScreen';
import WithdrawConfirmationScreen from '../screens/WithdrawConfirmationScreen';
import MobilePrepaidScreen from '../screens/MobilePrepaidScreen';
import MobilePrepaidConfirmScreen from '../screens/MobilePrepaidConfirmScreen';
import MobilePrepaidSuccessScreen from '../screens/MobilePrepaidSuccessScreen';
import BeneficiaryScreen from '../screens/BeneficiaryScreen';
import AddBeneficiaryScreen from '../screens/AddBeneficiaryScreen';
import BeneficiaryConfirmScreen from '../screens/BeneficiaryConfirmScreen';
import CreditCardScreen from '../screens/CreditCardScreen';
import CreditCardConfirmationScreen from '../screens/CreditCardConfirmationScreen';
import PayTheBillScreen from '../screens/PayTheBillScreen';
import ElectricPaymentScreen from '../screens/ElectricPaymentScreen';
import BillCodeInputScreen from '../screens/BillCodeInputScreen';
import ElectricBillOTPScreen from '../screens/ElectricBillOTPScreen';
import ElectricBillConfirmationScreen from '../screens/ElectricBillConfirmationScreen';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SignIn">
        <Stack.Screen name="SignIn" component={SignInScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SignUp" component={SignUpScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ForgotPasswordOTP" component={ForgotPasswordOTPScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} options={{ headerShown: false }} />
        <Stack.Screen name="PasswordChanged" component={PasswordChangedScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Main" component={BottomTabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="Branch" component={BranchScreen} options={{ headerShown: false }} />
        <Stack.Screen name="InterestRate" component={InterestRateScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Exchange" component={ExchangeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Transfer" component={TransferScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Confirm" component={ConfirmScreen} options={{ headerShown: false }} />
        <Stack.Screen name="TransferCardConfirmation" component={TransferCardConfirmationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ConfirmAnotherBank" component={ConfirmAnotherBankScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ChatDetail" component={ChatDetailScreen} options={{ headerShown: false }} />
        <Stack.Screen name="AppInformation" component={AppInformationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="TransactionReport" component={TransactionReportScreen} options={{ headerShown: false }} />
        <Stack.Screen name="AccountAndCard" component={AccountAndCardScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CardDetail" component={CardDetailScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Withdraw" component={WithdrawScreen} options={{ headerShown: false }} />
        <Stack.Screen name="WithdrawConfirmation" component={WithdrawConfirmationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MobilePrepaid" component={MobilePrepaidScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MobilePrepaidConfirm" component={MobilePrepaidConfirmScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MobilePrepaidSuccess" component={MobilePrepaidSuccessScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Beneficiary" component={BeneficiaryScreen} options={{ headerShown: false }} />
        <Stack.Screen name="AddBeneficiary" component={AddBeneficiaryScreen} options={{ headerShown: false }} />
        <Stack.Screen name="BeneficiaryConfirm" component={BeneficiaryConfirmScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CreditCard" component={CreditCardScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CreditCardConfirmation" component={CreditCardConfirmationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="PayTheBill" component={PayTheBillScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ElectricPayment" component={ElectricPaymentScreen} options={{ headerShown: false }} />
        <Stack.Screen name="BillCodeInput" component={BillCodeInputScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ElectricBillOTP" component={ElectricBillOTPScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ElectricBillConfirmation" component={ElectricBillConfirmationScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;
