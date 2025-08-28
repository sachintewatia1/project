




// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Image,
//   Alert,
// } from 'react-native';
// // import DropDownPicker from 'react-native-dropdown-picker';
// import * as ImagePicker from 'react-native-image-picker';
// import { Dropdown } from 'react-native-paper-dropdown';
// import { Provider as PaperProvider } from 'react-native-paper';
//  import DropDownPicker from 'react-native-dropdown-picker';
// type RootStackParamList = {
//   Login: undefined;
//   };


// import { useNavigation } from '@react-navigation/native';
//  import { NativeStackNavigationProp } from '@react-navigation/native-stack';

//  type ErrorsType = {
//   accountType?: string;
//   title?: string;
//   fullName?: string;
//   mobileNumber?: string;
//   email?: string;
//   address?: string;
//   state?: string;
//   district?: string;
//   pincode?: string;
//   dealerName?: string;
//   dealerMobile?: string;
//   distributorName?: string;
//   idNumber?: string;
//   frontImage?: string;
//   backImage?: string;
//   bankName?: string;
//   ifsc?: string;
//   accountNumber?: string;
//   accountName?: string;
//   confirmAccountNumber?: string;
// };

// const PersonalDetailsForm = () => {
//    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

//   const [activeTab, setActiveTab] = useState<'personal' | 'id' | 'bank'>('personal');
//   const [idSubTab, setIdSubTab] = useState<'aadhaar' | 'pan'>('aadhaar');

//   // Personal form states
//   const [accountTypeOpen, setAccountTypeOpen] = useState(false);
//   const [accountType, setAccountType] = useState<string | null>(null);
//   const [accountTypes, setAccountTypes] = useState([
//     { label: 'Saving', value: 'saving' },
//     { label: 'Current', value: 'current' },
//   ]);
  

//   const [titleOpen, setTitleOpen] = useState(false);
//   const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
//   const [title, setTitles] = useState([
//     { label: 'Mr', value: 'Mr' },
//     { label: 'Mrs', value: 'Mrs' },
//   ]);

//   const [stateOpen, setStateOpen] = useState(false);
//   const [selectedState, setSelectedState] = useState<string | null>(null);
//   const [states, setStates] = useState([
//     { label: 'Maharashtra', value: 'maharashtra' },
//     { label: 'Karnataka', value: 'karnataka' },
//     { label: 'Delhi', value: 'delhi' },
//     { label: 'Punjab', value: 'pb' },
//     { label: 'Rajasthan', value: 'rj' },
//     { label: 'Tamil Nadu', value: 'tn' },
//     { label: 'Uttar Pradesh', value: 'up' },
//     { label: 'West Bengal', value: 'wb' },{ label: 'Andhra Pradesh', value: 'ap' },
//     { label: 'Bihar', value: 'br' },
//     { label: 'Goa', value: 'ga' },
//     { label: 'Gujarat', value: 'gj' },
//     { label: 'Haryana', value: 'hr' },
//     { label: 'Kerala', value: 'kl' },
//   ]);

//   const [districtOpen, setDistrictOpen] = useState(false);
//   const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
//   const [districts, setDistricts] = useState([
//     { label: 'Pune', value: 'pune' },
//     { label: 'Mumbai', value: 'mumbai' },
//     { label: 'Nagpur', value: 'nagpur' },
//   ]);

//   const [fullName, setFullName] = useState('');
//   const [email, setEmail] = useState('');
//   const [mobileNumber, setMobileNumber] = useState('');
//   const [address, setAddress] = useState('');
//   const [pincode, setPincode] = useState('');
//   const [dealerName, setDealerName] = useState('');
//   const [dealerMobile, setDealerMobile] = useState('');
//   const [distributorName, setDistributorName] = useState('');

  
//   // Bank details states
//   const[accountName,setAccountName]= useState('');
//   const [bankName, setBankName] = useState('');
  
//   const [accountNumber, setAccountNumber] = useState('');
//    const [confirmAccountNumber, setConfirmAccountNumber] = useState('');
//    const [ifsc, setIfsc] = useState('');



//   const [aadhaarNumber, setAadhaarNumber] = useState('');
// const [aadhaarFront, setAadhaarFront] = useState<any>(null);
// const [aadhaarBack, setAadhaarBack] = useState<any>(null);

// const [panNumber, setPanNumber] = useState('');
// const [panFront, setPanFront] = useState<any>(null);
// const [panBack, setPanBack] = useState<any>(null);


//   // Errors
//   const [errors, setErrors] = useState<ErrorsType>({});

//   const pickImage = (setImage: any) => {
//     ImagePicker.launchImageLibrary({ mediaType: 'photo' }, (response) => {
//       if (response.assets && response.assets.length > 0) {
//         setImage(response.assets[0]);
//       }
//     });
//   };

// const validateIdForm = () => {
//   const newErrors: ErrorsType = {};

//   if (idSubTab === 'aadhaar') {
//     if (!aadhaarNumber.trim()) newErrors.idNumber = 'Please enter Aadhaar number';
//     if (!aadhaarFront) newErrors.frontImage = 'Please upload Aadhaar front image';
//     if (!aadhaarBack) newErrors.backImage = 'Please upload Aadhaar back image';
//   } else {
//     if (!panNumber.trim()) newErrors.idNumber = 'Please enter PAN number';
//     if (!panFront) newErrors.frontImage = 'Please upload front image';
//      if (!panBack) newErrors.backImage = 'Please upload back image';
//   }

//   setErrors(newErrors);
//   return Object.keys(newErrors).length === 0;
// };






//   const validatePersonalForm = () => {
//     const newErrors: ErrorsType = {};
//     if (!accountType) newErrors.accountType = 'Please select account type';
//     if (!selectedTitle) newErrors.title = 'Please select title';
//     if (!fullName.trim()) newErrors.fullName = 'Please enter full name';
//     if (!email.trim()) newErrors.email = 'Please enter email';
//     else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = 'Invalid email format';
//     if (!address.trim()) newErrors.address = 'Please enter address';
//     if (!selectedState) newErrors.state = 'Please select state';
//     if (!selectedDistrict) newErrors.district = 'Please select district';
//     if (!pincode.trim()) newErrors.pincode = 'Please enter pincode';
//     else if (!/^\d{6}$/.test(pincode)) newErrors.pincode = 'Pincode must be 6 digits';
//     if (!dealerMobile.trim() && !/^[6-9]\d{9}$/.test(dealerMobile))
//       newErrors.dealerMobile = 'Dealer mobile must start with 6-9 and be 10 digits';
// if (!dealerName.trim()) newErrors.dealerName = 'Please enter pincode';
//     if (!distributorName.trim()) newErrors.distributorName = 'Please enter pincode';
//  if (!mobileNumber.trim()) newErrors.mobileNumber = 'Please enter mobile number';
//     else if (!/^[6-9]\d{9}$/.test(mobileNumber)) newErrors.mobileNumber = ' mobile number must start with 6-9 and be 10 digits';


// setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };




//   const validateBankForm = () => {
//     const newErrors: ErrorsType = {};
//     if (!accountName.trim()) newErrors.accountName = 'Please enter account name';
//     if (!bankName.trim()) newErrors.bankName = 'Please enter bank name';
//     if (!ifsc.trim()) newErrors.ifsc = 'Please enter IFSC code';
//     else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) newErrors.ifsc = 'Invalid email format.Example: SBIN0001234';
//     if (!accountNumber.trim()) newErrors.accountNumber = 'Please enter account number';
//      else if (!/^\d{9,18}$/.test(accountNumber)) 
//       newErrors.accountNumber =  'Account number must be 9 to 18 digits only';
//       if (!confirmAccountNumber.trim()) newErrors.confirmAccountNumber = 'Please enter confirm account number';
//            else if  (accountNumber !== confirmAccountNumber) 
//       newErrors.confirmAccountNumber =  'Account number do not match';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // Unified navigation handler
//   const goToTab = (targetTab: 'personal' | 'id' | 'bank') => {
//     if (targetTab === 'personal') {
//       setActiveTab('personal');
//     } else if (targetTab === 'id') {
//       if (validatePersonalForm()) {
//         setActiveTab('id');
//       }
//     } else if (targetTab === 'bank') {
//       if (validatePersonalForm() && validateIdForm()) {
//         setActiveTab('bank');
//       }
//     }
//   };

//  const handleNext = () => {
//   if (activeTab === 'personal' && validatePersonalForm()) {
//     setActiveTab('id');
//     setIdSubTab('aadhaar'); // start at Aadhaar
//   } 
//   else if (activeTab === 'id') {
//     if (idSubTab === 'aadhaar' && validateIdForm()) {
//       setIdSubTab('pan'); // go to PAN without leaving "id" tab
//     } 
//     else if (idSubTab === 'pan' && validateIdForm()) {
//       setActiveTab('bank'); // after PAN go to Bank
//     }
//   } 
//   else if (activeTab === 'bank' && validateBankForm()) {
//   // Optionally show success before navigating
//   Alert.alert('Success', 'Form submitted successfully!', [
//     {
//       text: 'OK',
//       onPress: () => navigation.navigate('Login'), // 👈 Go to Login after OK
//     },
//   ]);
// }

// };


//   return (
//     <ScrollView style={styles.container}>
//       <Image source={require('../images/Alpha.png')} style={styles.mainlogo} />
//       {/* <Image source={require('./images/Alpha.png')}></Image> */}
//       <Text style={styles.heading}>Join the Alpha, Elevate Your Impact</Text>
//       <Text style={styles.subheading}>
//         Sign up to unlock exclusive rewards, track your achievements, and grow with every sale.
//       </Text>

//       {/* Tabs */}
//       <View style={styles.tabs}>
//         <Text style={[styles.tabText, activeTab === 'personal' && styles.activeTab]} onPress={() => goToTab('personal')}>
//           Personal Details
//         </Text>
//         <Text style={[styles.tabText, activeTab === 'id' && styles.activeTab]} onPress={() => goToTab('id')}>
//           ID Proof
//         </Text>
//         <Text style={[styles.tabText, activeTab === 'bank' && styles.activeTab]} onPress={() => goToTab('bank')}>
//           Bank Details
//         </Text>
//       </View>

//       {/* Personal Details Tab */}
//       {activeTab === 'personal' && (
//         <>
//            <DropDownPicker placeholder="Select Account Type *" open={accountTypeOpen} value={accountType} items={accountTypes}
//             setOpen={setAccountTypeOpen} setValue={setAccountType} setItems={setAccountTypes} zIndex={3000}
//             zIndexInverse={1000} style={styles.dropdown} />
//           {errors.accountType && <Text style={styles.errorText}>{errors.accountType}</Text>} 

//           <DropDownPicker placeholder="Select Title *" open={titleOpen} value={selectedTitle} items={title}
//             setOpen={setTitleOpen} setValue={setSelectedTitle} setItems={setTitles}  zIndex={2000}
//             zIndexInverse={2000} style={styles.dropdown} />
//           {errors.title && <Text style={styles.errorText}>{errors.title}</Text>} 

//           <TextInput placeholder="Full name (as per Aadhaar) *" style={styles.input} value={fullName} onChangeText={setFullName} />
//           {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}

//           <TextInput placeholder="Mobile Number *" style={styles.input}  value={mobileNumber} onChangeText={setMobileNumber}  />
//           {errors.mobileNumber && <Text style={styles.errorText}>{errors.mobileNumber}</Text>}

//           <TextInput placeholder="Email *" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
//           {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

//           <TextInput placeholder="Address *" style={styles.input} value={address} onChangeText={setAddress} />
//           {errors.address && <Text style={styles.errorText}>{errors.address}</Text>}

       
//            <DropDownPicker
//   placeholder="Select State *"
//   open={stateOpen}
//   value={selectedState}
//   items={states}
//   setOpen={setStateOpen}
//   setValue={setSelectedState}
//   setItems={setStates}
//   style={styles.dropdown}
//   zIndex={3000}
//   zIndexInverse={1000}
// />
// {errors.state && <Text style={styles.errorText}>{errors.state}</Text>}

// <DropDownPicker
//   placeholder="Select District *"
//   open={districtOpen}
//   value={selectedDistrict}
//   items={districts}
//   setOpen={setDistrictOpen} 
//   setValue={setSelectedDistrict}
//   setItems={setDistricts}
//   style={styles.dropdown}
//   zIndex={2000}
//   zIndexInverse={2000}
// />
// {errors.district && <Text style={styles.errorText}>{errors.district}</Text>} 

//           <TextInput placeholder="Pincode *" style={styles.input} value={pincode} onChangeText={setPincode} keyboardType="numeric" />
//           {errors.pincode && <Text style={styles.errorText}>{errors.pincode}</Text>}

//           <TextInput placeholder="Dealer Name" style={styles.input} value={dealerName} onChangeText={setDealerName} />
//           {errors.dealerName && <Text style={styles.errorText}>{errors.dealerName}</Text>}


//           <TextInput placeholder="Dealer Mobile Number" style={styles.input} value={dealerMobile} onChangeText={setDealerMobile} keyboardType="numeric" />
//           {errors.dealerMobile && <Text style={styles.errorText}>{errors.dealerMobile}</Text>}

//           <TextInput placeholder="Distributor Name" style={styles.input} value={distributorName} onChangeText={setDistributorName} />
//        {errors.distributorName && <Text style={styles.errorText}>{errors.distributorName}</Text>}
//         </>
//       )}

// {activeTab === 'id' && (
//   <>
//     <Text style={styles.documenttext}>Select document Type</Text>
//     <View style={styles.subTabs}>
//       <TouchableOpacity onPress={() => setIdSubTab('aadhaar')}>
//         <Text style={[styles.subTabText, idSubTab === 'aadhaar' && styles.activeSubTab]}>Aadhaar</Text>
//       </TouchableOpacity>
//       <TouchableOpacity onPress={() => setIdSubTab('pan')}>
//         <Text style={[styles.subTabText, idSubTab === 'pan' && styles.activeSubTab]}>PAN</Text>
//       </TouchableOpacity>
//     </View>

//     {idSubTab === 'aadhaar' && (
//       <>
//         <TextInput placeholder="Aadhaar Number *" style={styles.input} value={aadhaarNumber} onChangeText={setAadhaarNumber} />
//         {errors.idNumber && <Text style={styles.errorText}>{errors.idNumber}</Text>}
// <View >   
//        <TouchableOpacity style={styles.imageButton} onPress={() => pickImage(setAadhaarFront)}>
//           <Text style={styles.imageButtonText}>{aadhaarFront ? 'Change Aadhaar Front' : 'Upload Aadhaar Front'}</Text>
//         </TouchableOpacity>
//         {errors.frontImage && <Text style={styles.errorText}>{errors.frontImage}</Text>}

//         <TouchableOpacity style={styles.imageButton} onPress={() => pickImage(setAadhaarBack)}>
//           <Text style={styles.imageButtonText}>{aadhaarBack ? 'Change Aadhaar Back' : 'Upload Aadhaar Back'}</Text>
//         </TouchableOpacity>
//         {errors.backImage && <Text style={styles.errorText}>{errors.backImage}</Text>}
//         </View>

//       </>
//     )}

//     {idSubTab === 'pan' && (
//       <>
//         <TextInput placeholder="PAN Number *" style={styles.input} value={panNumber} onChangeText={setPanNumber} />
//         {errors.idNumber && <Text style={styles.errorText}>{errors.idNumber}</Text>}

//         <TouchableOpacity style={styles.imageButton} onPress={() => pickImage(setPanFront)}>
//           <Text style={styles.imageButtonText}>{panFront ? 'Change PAN Image' : 'Upload PAN Image'}</Text>
//         </TouchableOpacity>
//         {errors.frontImage && <Text style={styles.errorText}>{errors.frontImage}</Text>}

//          <TouchableOpacity style={styles.imageButton} onPress={() => pickImage(setPanBack)}>
//           <Text style={styles.imageButtonText}>{panBack ? 'Change PAN Image' : 'Upload PAN Image'}</Text>
//         </TouchableOpacity>
//         {errors.frontImage && <Text style={styles.errorText}>{errors.frontImage}</Text>}
//       </>
//     )}
//   </>
// )}

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import * as ImagePicker from 'react-native-image-picker';
import DropDownPicker from 'react-native-dropdown-picker';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Login: undefined;
};

type ErrorsType = {
  accountType?: string;
  title?: string;
  fullName?: string;
  mobileNumber?: string;
  email?: string;
  address?: string;
  state?: string;
  district?: string;
  pincode?: string;
  dealerName?: string;
  dealerMobile?: string;
  distributorName?: string;
  idNumber?: string;
  frontImage?: string;
  backImage?: string;
  bankName?: string;
  ifsc?: string;
  accountNumber?: string;
  accountName?: string;
  confirmAccountNumber?: string;
};

const PersonalDetailsForm = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [activeTab, setActiveTab] = useState<'personal' | 'id' | 'bank'>('personal');
  const [idSubTab, setIdSubTab] = useState<'aadhaar' | 'pan'>('aadhaar');

  // Personal states
  const [accountTypeOpen, setAccountTypeOpen] = useState(false);
  const [accountType, setAccountType] = useState<string | null>(null);
  const [accountTypes, setAccountTypes] = useState([
    { label: 'Saving', value: 'saving' },
    { label: 'Current', value: 'current' },
  ]);

  const [titleOpen, setTitleOpen] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [title, setTitles] = useState([
    { label: 'Mr', value: 'Mr' },
    { label: 'Mrs', value: 'Mrs' },
  ]);

  const [stateOpen, setStateOpen] = useState(false);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [states, setStates] = useState([
    { label: 'Maharashtra', value: 'maharashtra' },
    { label: 'Karnataka', value: 'karnataka' },
    { label: 'Delhi', value: 'delhi' },
    { label: 'Punjab', value: 'pb' },
    { label: 'Rajasthan', value: 'rj' },
    { label: 'Tamil Nadu', value: 'tn' },
    { label: 'Uttar Pradesh', value: 'up' },
    { label: 'West Bengal', value: 'wb' },
    { label: 'Andhra Pradesh', value: 'ap' },
    { label: 'Bihar', value: 'br' },
    { label: 'Goa', value: 'ga' },
    { label: 'Gujarat', value: 'gj' },
    { label: 'Haryana', value: 'hr' },
    { label: 'Kerala', value: 'kl' },
  ]);

  const [districtOpen, setDistrictOpen] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [districts, setDistricts] = useState([
    { label: 'Pune', value: 'pune' },
    { label: 'Mumbai', value: 'mumbai' },
    { label: 'Nagpur', value: 'nagpur' },
  ]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [dealerName, setDealerName] = useState('');
  const [dealerMobile, setDealerMobile] = useState('');
  const [distributorName, setDistributorName] = useState('');

  // Bank states
  const [accountName, setAccountName] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [confirmAccountNumber, setConfirmAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');

  // Aadhaar / PAN states
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [aadhaarFront, setAadhaarFront] = useState<any>(null);
  const [aadhaarBack, setAadhaarBack] = useState<any>(null);

  const [panNumber, setPanNumber] = useState('');
  const [panFront, setPanFront] = useState<any>(null);
  const [panBack, setPanBack] = useState<any>(null);

  // Errors
  const [errors, setErrors] = useState<ErrorsType>({});

  // // Pick image from camera only
  // const pickImage = (setImage: any) => {
  //   const options: ImagePicker.CameraOptions = {
  //     mediaType: 'photo',
  //     saveToPhotos: true, // 👈 saves to gallery
  //   };

  //   ImagePicker.launchCamera(options, (response) => {
  //     if (response.assets && response.assets.length > 0) {
  //       setImage(response.assets[0]);
  //     }
  //   });
  // };
  // Function to capture photo and then open gallery
const captureAndPickImage = (setImage: any) => {
  const cameraOptions: ImagePicker.CameraOptions = {
    mediaType: 'photo',
    saveToPhotos: true, // saves to gallery
  };

  // Step 1: Capture using camera
  ImagePicker.launchCamera(cameraOptions, (cameraResponse) => {
    if (cameraResponse.didCancel) {
      return;
    }
    if (cameraResponse.errorCode) {
      Alert.alert('Camera Error', cameraResponse.errorMessage || 'Something went wrong');
      return;
    }

    // Step 2: After saving, open gallery so user can pick from all photos
    const galleryOptions: ImagePicker.ImageLibraryOptions = {
      mediaType: 'photo',
      selectionLimit: 1, // allow only 1
    };

    ImagePicker.launchImageLibrary(galleryOptions, (galleryResponse) => {
      if (galleryResponse.assets && galleryResponse.assets.length > 0) {
        setImage(galleryResponse.assets[0]);
      }
    });
  });
};


  // -------- Validation Functions --------
  const validateIdForm = () => {
    const newErrors: ErrorsType = {};
    if (idSubTab === 'aadhaar') {
      if (!aadhaarNumber.trim()) newErrors.idNumber = 'Please enter Aadhaar number';
      if (!aadhaarFront) newErrors.frontImage = 'Please upload Aadhaar front image';
      if (!aadhaarBack) newErrors.backImage = 'Please upload Aadhaar back image';
    } else {
      if (!panNumber.trim()) newErrors.idNumber = 'Please enter PAN number';
      if (!panFront) newErrors.frontImage = 'Please upload front image';
      if (!panBack) newErrors.backImage = 'Please upload back image';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePersonalForm = () => {
    const newErrors: ErrorsType = {};
    if (!accountType) newErrors.accountType = 'Please select account type';
    if (!selectedTitle) newErrors.title = 'Please select title';
    if (!fullName.trim()) newErrors.fullName = 'Please enter full name';
    if (!email.trim()) newErrors.email = 'Please enter email';
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = 'Invalid email format';
    if (!address.trim()) newErrors.address = 'Please enter address';
    if (!selectedState) newErrors.state = 'Please select state';
    if (!selectedDistrict) newErrors.district = 'Please select district';
    if (!pincode.trim()) newErrors.pincode = 'Please enter pincode';
    else if (!/^\d{6}$/.test(pincode)) newErrors.pincode = 'Pincode must be 6 digits';
    if (!dealerMobile.trim() && !/^[6-9]\d{9}$/.test(dealerMobile))
      newErrors.dealerMobile = 'Dealer mobile must start with 6-9 and be 10 digits';
    if (!dealerName.trim()) newErrors.dealerName = 'Please enter dealer name';
    if (!distributorName.trim()) newErrors.distributorName = 'Please enter distributor name';
    if (!mobileNumber.trim()) newErrors.mobileNumber = 'Please enter mobile number';
    else if (!/^[6-9]\d{9}$/.test(mobileNumber))
      newErrors.mobileNumber = 'Mobile number must start with 6-9 and be 10 digits';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateBankForm = () => {
    const newErrors: ErrorsType = {};
    if (!accountName.trim()) newErrors.accountName = 'Please enter account name';
    if (!bankName.trim()) newErrors.bankName = 'Please enter bank name';
    if (!ifsc.trim()) newErrors.ifsc = 'Please enter IFSC code';
    else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc))
      newErrors.ifsc = 'Invalid IFSC format. Example: SBIN0001234';
    if (!accountNumber.trim()) newErrors.accountNumber = 'Please enter account number';
    else if (!/^\d{9,18}$/.test(accountNumber))
      newErrors.accountNumber = 'Account number must be 9 to 18 digits only';
    if (!confirmAccountNumber.trim())
      newErrors.confirmAccountNumber = 'Please enter confirm account number';
    else if (accountNumber !== confirmAccountNumber)
      newErrors.confirmAccountNumber = 'Account number do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // -------- Navigation handler --------
  const goToTab = (targetTab: 'personal' | 'id' | 'bank') => {
    if (targetTab === 'personal') {
      setActiveTab('personal');
    } else if (targetTab === 'id') {
      if (validatePersonalForm()) setActiveTab('id');
    } else if (targetTab === 'bank') {
      if (validatePersonalForm() && validateIdForm()) setActiveTab('bank');
    }
  };

  const handleNext = () => {
    if (activeTab === 'personal' && validatePersonalForm()) {
      setActiveTab('id');
      setIdSubTab('aadhaar');
    } else if (activeTab === 'id') {
      if (idSubTab === 'aadhaar' && validateIdForm()) {
        setIdSubTab('pan');
      } else if (idSubTab === 'pan' && validateIdForm()) {
        setActiveTab('bank');
      }
    } else if (activeTab === 'bank' && validateBankForm()) {
      Alert.alert('Success', 'Form submitted successfully!', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={require('../images/Alpha.png')} style={styles.mainlogo} />
      <Text style={styles.heading}>Join the Alpha, Elevate Your Impact</Text>
      <Text style={styles.subheading}>
        Sign up to unlock exclusive rewards, track your achievements, and grow with every sale.
      </Text>

      {/* Tabs */}
      <View style={styles.tabs}>
        <Text style={[styles.tabText, activeTab === 'personal' && styles.activeTab]} onPress={() => goToTab('personal')}>
          Personal Details
        </Text>
        <Text style={[styles.tabText, activeTab === 'id' && styles.activeTab]} onPress={() => goToTab('id')}>
          ID Proof
        </Text>
        <Text style={[styles.tabText, activeTab === 'bank' && styles.activeTab]} onPress={() => goToTab('bank')}>
          Bank Details
        </Text>
      </View>

      {/* -------- Personal Tab -------- */}
      {activeTab === 'personal' && (
        <>
          {/* Account Type */}
          <DropDownPicker
            placeholder="Select Account Type *"
            open={accountTypeOpen}
            value={accountType}
            items={accountTypes}
            setOpen={setAccountTypeOpen}
            setValue={setAccountType}
            setItems={setAccountTypes}
            zIndex={3000}
            zIndexInverse={1000}
            style={styles.dropdown}
          />
          {errors.accountType && <Text style={styles.errorText}>{errors.accountType}</Text>}

          {/* Title */}
          <DropDownPicker
            placeholder="Select Title *"
            open={titleOpen}
            value={selectedTitle}
            items={title}
            setOpen={setTitleOpen}
            setValue={setSelectedTitle}
            setItems={setTitles}
            zIndex={2000}
            zIndexInverse={2000}
            style={styles.dropdown}
          />
          {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}

          {/* Inputs */}
          <TextInput placeholder="Full name (as per Aadhaar) *" style={styles.input} value={fullName} onChangeText={setFullName} />
          {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}

          <TextInput placeholder="Mobile Number *" style={styles.input} value={mobileNumber} onChangeText={setMobileNumber} />
          {errors.mobileNumber && <Text style={styles.errorText}>{errors.mobileNumber}</Text>}

          <TextInput placeholder="Email *" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

          <TextInput placeholder="Address *" style={styles.input} value={address} onChangeText={setAddress} />
          {errors.address && <Text style={styles.errorText}>{errors.address}</Text>}

          {/* State & District */}
          <DropDownPicker
            placeholder="Select State *"
            open={stateOpen}
            value={selectedState}
            items={states}
            setOpen={setStateOpen}
            setValue={setSelectedState}
            setItems={setStates}
            style={styles.dropdown}
            zIndex={3000}
            zIndexInverse={1000}
          />
          {errors.state && <Text style={styles.errorText}>{errors.state}</Text>}

          <DropDownPicker
            placeholder="Select District *"
            open={districtOpen}
            value={selectedDistrict}
            items={districts}
            setOpen={setDistrictOpen}
            setValue={setSelectedDistrict}
            setItems={setDistricts}
            style={styles.dropdown}
            zIndex={2000}
            zIndexInverse={2000}
          />
          {errors.district && <Text style={styles.errorText}>{errors.district}</Text>}

          <TextInput placeholder="Pincode *" style={styles.input} value={pincode} onChangeText={setPincode} keyboardType="numeric" />
          {errors.pincode && <Text style={styles.errorText}>{errors.pincode}</Text>}

          <TextInput placeholder="Dealer Name" style={styles.input} value={dealerName} onChangeText={setDealerName} />
          {errors.dealerName && <Text style={styles.errorText}>{errors.dealerName}</Text>}

          <TextInput placeholder="Dealer Mobile Number" style={styles.input} value={dealerMobile} onChangeText={setDealerMobile} keyboardType="numeric" />
          {errors.dealerMobile && <Text style={styles.errorText}>{errors.dealerMobile}</Text>}

          <TextInput placeholder="Distributor Name" style={styles.input} value={distributorName} onChangeText={setDistributorName} />
          {errors.distributorName && <Text style={styles.errorText}>{errors.distributorName}</Text>}
        </>
      )}

      {/* -------- ID Proof Tab -------- */}
      {activeTab === 'id' && (
        <>
          <Text style={styles.documenttext}>Select document Type</Text>
          <View style={styles.subTabs}>
            <TouchableOpacity onPress={() => setIdSubTab('aadhaar')}>
              <Text style={[styles.subTabText, idSubTab === 'aadhaar' && styles.activeSubTab]}>Aadhaar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIdSubTab('pan')}>
              <Text style={[styles.subTabText, idSubTab === 'pan' && styles.activeSubTab]}>PAN</Text>
            </TouchableOpacity>
          </View>

          {/* Aadhaar */}
          {idSubTab === 'aadhaar' && (
            <>
              <TextInput placeholder="Aadhaar Number *" style={styles.input} value={aadhaarNumber} onChangeText={setAadhaarNumber} />
              {errors.idNumber && <Text style={styles.errorText}>{errors.idNumber}</Text>}

              <TouchableOpacity style={styles.imageButton} onPress={() => captureAndPickImage(setAadhaarFront)}>
                <Text style={styles.imageButtonText}>{aadhaarFront ? 'Change Aadhaar Front' : 'Upload Aadhaar Front (Camera)'}</Text>
              </TouchableOpacity>
              {errors.frontImage && <Text style={styles.errorText}>{errors.frontImage}</Text>}

              <TouchableOpacity style={styles.imageButton} onPress={() => captureAndPickImage(setAadhaarBack)}>
                <Text style={styles.imageButtonText}>{aadhaarBack ? 'Change Aadhaar Back' : 'Upload Aadhaar Back (Camera)'}</Text>
              </TouchableOpacity>
              {errors.backImage && <Text style={styles.errorText}>{errors.backImage}</Text>}
            </>
          )}

          {/* PAN */}
          {idSubTab === 'pan' && (
            <>
              <TextInput placeholder="PAN Number *" style={styles.input} value={panNumber} onChangeText={setPanNumber} />
              {errors.idNumber && <Text style={styles.errorText}>{errors.idNumber}</Text>}

              <TouchableOpacity style={styles.imageButton} onPress={() => captureAndPickImage(setPanFront)}>
                <Text style={styles.imageButtonText}>{panFront ? 'Change PAN Front' : 'Upload PAN Front (Camera)'}</Text>
              </TouchableOpacity>
              {errors.frontImage && <Text style={styles.errorText}>{errors.frontImage}</Text>}

              <TouchableOpacity style={styles.imageButton} onPress={() => captureAndPickImage(setPanBack)}>
                <Text style={styles.imageButtonText}>{panBack ? 'Change PAN Back' : 'Upload PAN Back (Camera)'}</Text>
              </TouchableOpacity>
              {errors.backImage && <Text style={styles.errorText}>{errors.backImage}</Text>}
            </>
          )}
        </>
      )}
     
      {/* Bank Details Tab */}
      {activeTab === 'bank' && (
        <>
        <TextInput placeholder="Account Holder's Name *" style={styles.input} value={accountName} onChangeText={setAccountName} />
          {errors.accountName && <Text style={styles.errorText}>{errors.accountName}</Text>}

          <TextInput placeholder="Bank Name *" style={styles.input} value={bankName} onChangeText={setBankName} />
          {errors.bankName && <Text style={styles.errorText}>{errors.bankName}</Text>}

 <TextInput placeholder="Account Number *" style={styles.input} value={accountNumber} onChangeText={setAccountNumber} keyboardType="numeric" />
          {errors.accountNumber && <Text style={styles.errorText}>{errors.accountNumber}</Text>}

           <TextInput placeholder=" Conform Account Number *" style={styles.input} value={confirmAccountNumber} onChangeText={setConfirmAccountNumber} keyboardType="numeric" />
          {errors.confirmAccountNumber && <Text style={styles.errorText}>{errors.confirmAccountNumber}</Text>}


          <TextInput placeholder="IFSC Code *" style={styles.input} value={ifsc} onChangeText={setIfsc} />
          {errors.ifsc && <Text style={styles.errorText}>{errors.ifsc}</Text>}

                 </>
      )}

      {/* Next / Submit */}
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>{activeTab === 'bank' ? 'Submit' : 'Next'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: '#fff' },
  mainlogo: { width: 250, height: 50, resizeMode: 'contain', alignSelf: 'center',marginTop:20, },
  heading: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginVertical: 20},
  subheading: { fontSize: 16, textAlign: 'center', marginBottom: 10 },
  tabs: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
  tabText: { fontSize: 17, color: '#053704ff', padding: 5,fontWeight:'bold', },
  activeTab: { color: '#19b716ff', borderBottomWidth: 3, borderBottomColor: '#33db54ff' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 8, marginVertical: 5 },
  dropdown: { marginVertical: 5 },
  errorText: { color: 'red', fontSize: 12, marginBottom: 5 },
  button: { backgroundColor: '#28ab74ff', padding: 12, borderRadius: 5, marginTop:10,marginBottom:20, },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  documenttext:{fontSize:18, marginTop:10},
  subTabs: { flexDirection: 'row', justifyContent: 'center', marginBottom: 10, gap:20, marginTop:20 },
  subTabText: { fontSize: 18, color: '#053704ff', marginHorizontal: 10,fontWeight:'bold', },
  activeSubTab: { color:'#19b716ff', fontWeight: 'bold', borderBottomWidth: 3, borderBottomColor: '#33db54ff' },
  // imagebuttonstyle:{flexDirection:'row', height:200,width:200,gap:40,padding:20,justifyContent:'space-evenly',},
  imageButton: { borderWidth: 2, borderColor: '#ccc',  borderRadius: 5, alignItems: 'center', justifyContent:'center', height:40,marginTop:20,},
  imageButtonText: { color: '#000' },
});

export default PersonalDetailsForm;




































































































































































